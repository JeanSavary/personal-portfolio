import { spawn } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resumes } from "../resume/resume-data.mjs";
import { renderResume } from "../resume/resume-template.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const chromeCandidates = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  process.env.CHROME_PATH,
].filter(Boolean);
const chrome = chromeCandidates.find(existsSync);

if (!chrome) {
  throw new Error(
    "Chrome or Chromium is required. Install one or set CHROME_PATH to its executable.",
  );
}

const css = readFileSync(join(projectRoot, "resume/resume.css"), "utf8");
const logo = readFileSync(join(projectRoot, "public/collective-logo.jpeg")).toString(
  "base64",
);
const logoDataUrl = `data:image/jpeg;base64,${logo}`;
const buildDirectory = mkdtempSync(join(tmpdir(), "portfolio-resumes-"));
const chromeProfile = join(buildDirectory, "chrome-profile");

async function printPdf(language, htmlPath, pdfPath) {
  if (existsSync(pdfPath)) {
    unlinkSync(pdfPath);
  }

  const browser = spawn(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--disable-extensions",
      "--disable-background-networking",
      "--disable-component-update",
      "--no-first-run",
      "--no-pdf-header-footer",
      `--user-data-dir=${chromeProfile}-${language}`,
      `--print-to-pdf=${pdfPath}`,
      pathToFileURL(htmlPath).href,
    ],
    { detached: true, stdio: "ignore" },
  );

  let previousSize = 0;
  let stableChecks = 0;

  try {
    for (let attempt = 0; attempt < 120; attempt += 1) {
      await delay(250);
      if (!existsSync(pdfPath)) continue;

      const currentSize = statSync(pdfPath).size;
      stableChecks = currentSize > 1000 && currentSize === previousSize ? stableChecks + 1 : 0;
      previousSize = currentSize;
      if (stableChecks >= 2) return;
    }

    throw new Error(`Timed out while generating resume-${language}.pdf`);
  } finally {
    try {
      process.kill(-browser.pid, "SIGTERM");
    } catch {
      // Chrome may already have closed after writing the PDF.
    }
  }
}

try {
  for (const [language, resume] of Object.entries(resumes)) {
    const htmlPath = join(projectRoot, `resume/resume-${language}.html`);
    const pdfPath = join(projectRoot, `public/resumes/resume-${language}.pdf`);
    const html = renderResume(resume, css, logoDataUrl, language).replace(
      /[ \t]+$/gm,
      "",
    );
    writeFileSync(
      htmlPath,
      html,
    );
    await printPdf(language, htmlPath, pdfPath);
    console.log(`Generated ${pdfPath}`);
  }
} finally {
  rmSync(buildDirectory, { recursive: true, force: true });
}
