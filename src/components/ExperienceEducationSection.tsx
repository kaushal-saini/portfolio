"use client";

import { EDUCATION, EXPERIENCE_AND_RESEARCH } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function ExperienceEducationSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-20 border-b border-charcoal/15"
    >
      <div className="editorial-container">
        <SectionHeader
          index="04"
          eyebrow="Experience, Research & Education"
          title="Academic foundation &"
          italicSuffix="research practice"
          subtitle="Clear distinction between freelance platform research consultancy (WorldQuant BRAIN), academic engineering practice, and undergraduate study."
        />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Experience & Research */}
          <div className="lg:col-span-7 space-y-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-charcoal-soft pb-3 border-b border-charcoal/15">
              Experience &amp; Research Activities
            </h3>

            <div className="space-y-8">
              {EXPERIENCE_AND_RESEARCH.map((item, idx) => (
                <Reveal
                  key={item.role}
                  delay={idx * 0.08}
                  className="border-l-2 border-beige-muted pl-6 sm:pl-8 py-1 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-6">
                    <div>
                      <h4 className="font-serif text-2xl sm:text-3xl text-charcoal">
                        {item.role}
                      </h4>
                      <p className="text-sm font-medium text-charcoal-muted mt-1">
                        {item.organization}
                        <span className="mx-1.5 text-charcoal-soft" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono text-xs text-charcoal-soft">
                          {item.type}
                        </span>
                      </p>
                    </div>
                    <div className="shrink-0 text-left sm:text-right font-mono text-xs text-charcoal-soft pt-1">
                      <div>{item.period}</div>
                      <div>{item.location}</div>
                    </div>
                  </div>

                  <p className="text-xs font-mono leading-relaxed text-charcoal-muted bg-ivory-warm border border-charcoal/10 px-3.5 py-2.5">
                    {item.clarification}
                  </p>

                  <ul className="space-y-2.5">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal-muted"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-charcoal shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education */}
          <div id="education" className="scroll-mt-24 lg:col-span-5 space-y-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-charcoal-soft pb-3 border-b border-charcoal/15">
              Education
            </h3>

            <Reveal delay={0.1} className="border border-charcoal/15 bg-ivory-warm p-7 sm:p-9 space-y-6">
              <div className="space-y-2 pb-5 border-b border-charcoal/12">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-charcoal-soft">
                  {EDUCATION.period} · {EDUCATION.standing}
                </span>
                <h4 className="font-serif text-3xl text-charcoal leading-tight">
                  {EDUCATION.institution}
                </h4>
                <p className="text-sm font-medium text-charcoal">
                  {EDUCATION.degree}
                </p>
                <p className="text-sm text-charcoal-muted">
                  {EDUCATION.major}
                </p>
              </div>

              <ul className="space-y-3">
                {EDUCATION.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal-muted"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-beige-muted shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
