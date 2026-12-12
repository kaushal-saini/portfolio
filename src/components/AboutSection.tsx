"use client";

import { ABOUT } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-20 border-b border-charcoal/15 bg-ivory-warm/45"
    >
      <div className="editorial-container">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="An authentic"
          italicSuffix="learning trajectory"
          subtitle="Grounded in academic computer science, quantitative alpha exploration, and transparent hands-on prototyping."
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Pull quote + factual researcher dossier */}
          <Reveal className="lg:col-span-5 space-y-6">
            <blockquote className="font-serif italic text-2xl sm:text-[1.65rem] leading-[1.38] text-charcoal border-t border-b border-beige-muted py-5">
              “{ABOUT.pullQuote}”
            </blockquote>

            <div className="border border-charcoal/15 bg-ivory p-5 sm:p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-charcoal-soft pb-3 mb-2 border-b border-charcoal/12">
                Researcher Dossier
              </p>
              <dl className="divide-y divide-charcoal/10">
                {ABOUT.dossier.map((item) => (
                  <div
                    key={item.label}
                    className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal-soft shrink-0">
                      {item.label}
                    </dt>
                    <dd className="text-sm text-charcoal font-medium sm:text-right">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Narrative prose */}
          <Reveal delay={0.08} className="lg:col-span-7 space-y-5">
            {ABOUT.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base sm:text-[1.06rem] leading-[1.8] text-charcoal-muted"
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-2 p-5 bg-ivory border border-charcoal/15 border-l-2 border-l-charcoal">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1.5">
                Transparency Principle
              </p>
              <p className="text-sm leading-relaxed text-charcoal-muted">
                Every project showcased here reflects real public code and verified milestones.
                Where repositories were built as AI-assisted learning exercises, they are labeled
                honestly as practice—while I steadily build deeper, unassisted engineering mastery.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
