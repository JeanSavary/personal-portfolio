const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const renderExperience = (experience, labels, logoDataUrl) => `
  <div class="experience-item">
    <div class="experience-header">
      <div class="experience-title ${experience.logo ? "role-with-logo" : ""}">
        ${experience.logo ? `<img class="company-logo" src="${logoDataUrl}" alt="Collective.work logo" />` : ""}
        <span>${escapeHtml(experience.title)}</span>
      </div>
      <div class="experience-period">${escapeHtml(experience.date)}</div>
    </div>
    <div class="experience-company">${escapeHtml(experience.company)}</div>
    <ul>
      ${experience.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}
      ${(experience.outcomes ?? []).map((outcome) => `<li class="outcome">${escapeHtml(outcome)}</li>`).join("")}
    </ul>
    ${
      experience.stack
        ? `<div class="stack"><strong>${escapeHtml(labels.stack)}:</strong> ${escapeHtml(experience.stack)}</div>`
        : ""
    }
  </div>`;

const renderOtherExperience = (rows, title) => `
  <div class="other-experience-section">
    <div class="other-experience-title">${escapeHtml(title)}:</div>
    ${rows
      .map(
        ([role, company, period]) => `
          <div class="other-exp-item">
            <div class="other-exp-left">
              <span class="other-exp-role">${escapeHtml(role)}</span>
              <span class="other-exp-separator">|</span>
              <span class="other-exp-company">${escapeHtml(company)}</span>
            </div>
            <span class="other-exp-period">${escapeHtml(period)}</span>
          </div>`,
      )
      .join("")}
  </div>`;

export function renderResume(resume, css, logoDataUrl, language) {
  return `<!doctype html>
<html lang="${escapeHtml(language)}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Jean Savary - ${escapeHtml(resume.title)}</title>
    <style>${css}</style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <h1>${escapeHtml(resume.name)}</h1>
        <div class="subtitle">${escapeHtml(resume.title)}</div>
        <div class="contact-info">
          <span>📧 ${escapeHtml(resume.email)}</span>
          <span>🔗 ${escapeHtml(resume.linkedin)}</span>
          <span>📍 ${escapeHtml(resume.location)}</span>
          <span>🇫🇷🇺🇸🇪🇸 ${escapeHtml(resume.trilingual)}</span>
        </div>
      </div>

      <div class="summary">${escapeHtml(resume.summary)}</div>

      <div class="section">
        <div class="section-title">${escapeHtml(resume.labels.skills)}</div>
        <div class="skills-grid">
          <div class="skill-category"><strong>${escapeHtml(resume.labels.backend)}</strong><span>${escapeHtml(resume.skills.backend)}</span></div>
          <div class="skill-category"><strong>${escapeHtml(resume.labels.ai)}</strong><span>${escapeHtml(resume.skills.ai)}</span></div>
          <div class="skill-category"><strong>${escapeHtml(resume.labels.cloud)}</strong><span>${escapeHtml(resume.skills.cloud)}</span></div>
          <div class="skill-category"><strong>${escapeHtml(resume.labels.data)}</strong><span>${escapeHtml(resume.skills.data)}</span></div>
        </div>
      </div>

      <div class="section">
        <div class="section-title">${escapeHtml(resume.labels.experience)}</div>
        ${resume.experiences.map((experience) => renderExperience(experience, resume.labels, logoDataUrl)).join("")}
        ${renderOtherExperience(resume.otherWork, resume.labels.other)}
      </div>

      <div class="final-sections">
        <div class="section education-section">
          <div class="section-title">${escapeHtml(resume.labels.education)}</div>
          ${resume.education
            .map(
              ([degree, school, period]) => `
                <div class="education-item">
                  <strong>${escapeHtml(degree)}</strong><br />
                  <span>${escapeHtml(school)} • ${escapeHtml(period)}</span>
                </div>`,
            )
            .join("")}
        </div>

        <div class="section languages-section">
          <div class="section-title">${escapeHtml(resume.labels.languages)}</div>
          <div class="languages">
            ${resume.languageItems.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
          </div>
        </div>
      </div>
    </div>
  </body>
</html>`;
}
