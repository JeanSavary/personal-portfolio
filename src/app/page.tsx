/* eslint-disable @next/next/no-img-element */
"use client";

import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import KPIStrip from "@/components/kpi-strip";
import { useLanguage } from "@/contexts/language-context";
import { translations } from "@/data/translations";
import Link from "next/link";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import ProfessionalInfoSection from "@/components/professional-info-section";
import { ArrowUpRight } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  const { language } = useLanguage();
  const t = translations[language];
  return (
    <main className="min-h-dvh flex flex-col gap-10 relative">
      {/* Fixed KPI Strip on the right edge (desktop only) */}
      <div className="hidden lg:block fixed right-4 xl:right-20 top-1/2 -translate-y-1/2 z-40">
        <KPIStrip delay={BLUR_FADE_DELAY * 2} />
      </div>

      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2 flex flex-col order-2 md:order-1">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={`${t.hero.greeting} ${DATA.name.split(" ")[0]}`}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-md lg:text-lg"
                delay={BLUR_FADE_DELAY}
                text={t.hero.description}
              />
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <Avatar className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-slate-100">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
          {/* KPI Strip for mobile */}
          <div className="lg:hidden">
            <KPIStrip delay={BLUR_FADE_DELAY * 2} />
          </div>
        </div>
      </section>
      <section id="professional-info">
        <ProfessionalInfoSection delay={BLUR_FADE_DELAY * 2.5} />
      </section>
      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold">{t.sections.about}</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>{t.summary}</Markdown>
            </div>
          </BlurFade>
        </div>
      </section>
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">{t.sections.skills}</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-2">
            {DATA.skills.map((skill, id) => (
              <BlurFade
                key={skill.name}
                delay={BLUR_FADE_DELAY * 6 + id * 0.05}
              >
                <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-4 flex items-center gap-2">
                  {skill.icon && (
                    <skill.icon className="size-4 rounded overflow-hidden object-contain" />
                  )}
                  <span className="text-foreground text-sm font-medium">
                    {skill.name}
                  </span>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">{t.sections.work}</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 8}>
            <WorkSection />
          </BlurFade>
          {DATA.otherWork && DATA.otherWork.length > 0 && (
            <BlurFade delay={BLUR_FADE_DELAY * 8.5}>
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-muted-foreground mb-3">
                  Other Experience
                </h3>
                <div className="space-y-2.5">
                  {DATA.otherWork.map((exp, index) => (
                    <div
                      key={`${exp.company}-${index}`}
                      className="flex flex-col gap-0.5 text-sm text-muted-foreground"
                    >
                      <div className="font-medium text-foreground">
                        {exp.title}
                      </div>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-2">
                        <span>{exp.company}</span>
                        <span className="hidden sm:inline text-muted-foreground/50">•</span>
                        <span className="text-xs tabular-nums text-left">
                          {exp.start} - {exp.end}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </BlurFade>
          )}
        </div>
      </section>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">{t.sections.education}</h2>
          </BlurFade>
          <div className="flex flex-col gap-8">
            {DATA.education.map((education, index) => (
              <BlurFade
                key={education.school}
                delay={BLUR_FADE_DELAY * 10 + index * 0.05}
              >
                <Link
                  href={education.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col sm:flex-row sm:items-center gap-x-3 gap-y-1 justify-between group"
                >
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    {education.logoUrl ? (
                      <img
                        src={education.logoUrl}
                        alt={education.school}
                        className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
                      />
                    ) : (
                      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
                    )}
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold leading-none flex items-center gap-2">
                        {education.school}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                          aria-hidden
                        />
                      </div>
                      <div className="font-sans text-sm text-muted-foreground">
                        {t.education[index]?.degree || education.degree}
                      </div>
                    </div>
                  </div>
                  <div className="w-full pl-11 sm:w-auto sm:pl-0 flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-left sm:text-right flex-none">
                    <span>
                      {education.start} - {education.end}
                    </span>
                  </div>
                </Link>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="projects" className="mt-8">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <ProjectsSection />
        </BlurFade>
      </section>
      {/* <section id="hackathons">
        <BlurFade delay={BLUR_FADE_DELAY * 12}>
          <HackathonsSection />
        </BlurFade>
      </section> */}
      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
