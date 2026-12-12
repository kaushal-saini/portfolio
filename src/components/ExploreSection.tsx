"use client";

import { BrainCircuit, Code2, Cpu, Database, LineChart, ArrowUpRight } from "lucide-react";
import { EXPLORATION_AREAS, type ExplorationArea } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

const ICON_MAP: Record<ExplorationArea["icon"], typeof Code2> = {
  code: Code2,
  brain: BrainCircuit,
  chart: LineChart,
  database: Database,
  cpu: Cpu,
};

export function ExploreSection() {
  return (
    <section
      id="explore"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-20 border-b border-charcoal/15"
    >
      <div className="editorial-container">
        <SectionHeader
          index="02"
          eyebrow="What I Explore"
          title="Curiosity across"
          italicSuffix="five disciplines"
          subtitle="These domains represent active territories of study, experimentation, and practice—not premature claims of senior expertise."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-charcoal/15">
          {EXPLORATION_AREAS.map((area, idx) => {
            const Icon = ICON_MAP[area.icon];
            return (
              <Reveal
                key={area.index}
                delay={idx * 0.04}
                className="group relative p-7 sm:p-8 border-r border-b border-charcoal/15 bg-ivory hover:bg-ivory-warm transition-colors duration-300 flex flex-col justify-between"
              >
                {/* Subtle top bar accent on hover */}
                <span
                  className="absolute top-0 inset-x-0 h-[2px] bg-charcoal scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <span className="p-2 border border-charcoal/15 bg-ivory-paper text-charcoal group-hover:bg-charcoal group-hover:text-ivory transition-colors duration-300">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-xs tracking-[0.18em] text-charcoal-soft">
                        {area.index}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border border-beige-muted bg-beige/30 text-charcoal">
                      {area.domain}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[1.65rem] leading-snug text-charcoal mb-3">
                    {area.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-charcoal-muted mb-6">
                    {area.note}
                  </p>
                </div>

                <div className="pt-4 border-t border-charcoal/10 flex flex-wrap gap-2">
                  {area.focusPoints.map((point) => (
                    <span
                      key={point}
                      className="text-[11px] font-mono px-2.5 py-1 bg-ivory-paper border border-charcoal/12 text-charcoal"
                    >
                      {point}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}

          {/* Sixth editorial summary card */}
          <Reveal
            delay={0.2}
            className="p-7 sm:p-8 border-r border-b border-charcoal/15 bg-charcoal text-ivory flex flex-col justify-between"
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-beige">
                Interdisciplinary Lens
              </span>
              <h3 className="font-serif italic text-3xl leading-snug text-ivory mt-4 mb-4">
                Connecting systems thinking with analytical curiosity.
              </h3>
              <p className="text-sm leading-relaxed text-beige/90">
                Exploring multiple tracks early helps me recognize where software architecture,
                statistical modeling, and real-world domain constraints overlap.
              </p>
            </div>
            <div className="pt-6 border-t border-beige/25">
              <a
                href="#career-map"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-beige hover:text-ivory transition-colors"
              >
                <span>Inspect Career Roadmaps</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
