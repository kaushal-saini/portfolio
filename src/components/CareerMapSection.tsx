"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Compass, Layers, Milestone } from "lucide-react";
import { CAREER_TRACKS } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function CareerMapSection() {
  const [activeId, setActiveId] = useState(CAREER_TRACKS[0].id);
  const shouldReduceMotion = useReducedMotion();
  const activeTrack =
    CAREER_TRACKS.find((t) => t.id === activeId) ?? CAREER_TRACKS[0];

  return (
    <section
      id="career-map"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-20 border-b border-charcoal/15"
    >
      <div className="editorial-container">
        <SectionHeader
          index="06"
          eyebrow="Career Exploration"
          title="Five directions"
          italicSuffix="I am exploring"
          subtitle="An interactive career and research roadmap comparing demonstrated building blocks, relevant projects, and structured next milestones across domains."
        />

        <Reveal className="grid lg:grid-cols-12 border border-charcoal/20 bg-ivory">
          {/* Compact Mobile / Tablet Horizontal Selector */}
          <div
            className="lg:hidden flex flex-wrap gap-2 p-4 border-b border-charcoal/15 bg-ivory-warm"
            role="tablist"
            aria-label="Career exploration tracks mobile"
          >
            {CAREER_TRACKS.map((track) => {
              const selected = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(track.id)}
                  className={`px-3 py-2 text-left transition-colors border font-mono text-[11px] uppercase tracking-[0.1em] ${
                    selected
                      ? "bg-charcoal text-ivory border-charcoal"
                      : "bg-ivory text-charcoal border-charcoal/20 hover:border-charcoal"
                  }`}
                >
                  {track.index} · {track.title.split("&")[0].trim()}
                </button>
              );
            })}
          </div>

          {/* Desktop Left Selector Rail */}
          <div
            className="hidden lg:flex lg:col-span-4 border-r border-charcoal/20 divide-y divide-charcoal/12 flex-col"
            role="tablist"
            aria-label="Career exploration tracks"
          >
            {CAREER_TRACKS.map((track) => {
              const selected = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(track.id)}
                  className={`w-full text-left p-5 sm:p-6 transition-all duration-200 flex items-start justify-between gap-4 flex-1 ${
                    selected
                      ? "bg-charcoal text-ivory"
                      : "bg-ivory hover:bg-ivory-warm text-charcoal"
                  }`}
                >
                  <div>
                    <div
                      className={`font-mono text-[11px] uppercase tracking-[0.15em] mb-1.5 ${
                        selected ? "text-beige" : "text-charcoal-soft"
                      }`}
                    >
                      {track.index} · {track.domainLabel}
                    </div>
                    <div className="font-serif text-xl sm:text-2xl leading-snug">
                      {track.title}
                    </div>
                  </div>
                  <span
                    className={`font-mono text-xs mt-1 transition-transform duration-200 ${
                      selected ? "text-beige translate-x-0.5" : "text-charcoal-soft"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right interactive dossier panel */}
          <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 bg-ivory-warm/45">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTrack.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="space-y-7"
              >
                {/* Header */}
                <div className="pb-5 border-b border-charcoal/15">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-charcoal-soft">
                      Track {activeTrack.index} · Exploration Dossier
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border border-beige-muted bg-beige/30 text-charcoal">
                      {activeTrack.domainLabel}
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl text-charcoal mb-2.5">
                    {activeTrack.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-charcoal-muted">
                    {activeTrack.alignmentSummary}
                  </p>
                </div>

                {/* Practiced vs Growth Focus */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="p-5 bg-ivory border border-charcoal/12">
                    <div className="flex items-center gap-2 mb-3">
                      <Layers className="w-4 h-4 text-charcoal" />
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-charcoal">
                        Practiced Building Blocks
                      </h4>
                    </div>
                    <ul className="space-y-2">
                      {activeTrack.demonstratedBlocks.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-charcoal-muted leading-relaxed"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-charcoal shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 bg-ivory border border-charcoal/12">
                    <div className="flex items-center gap-2 mb-3">
                      <Compass className="w-4 h-4 text-charcoal-muted" />
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-charcoal">
                        Active Growth Focus
                      </h4>
                    </div>
                    <ul className="space-y-2">
                      {activeTrack.growthFocus.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-charcoal-muted leading-relaxed"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-beige-muted shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 3-Stage Learning Roadmap */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Milestone className="w-4 h-4 text-charcoal" />
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-charcoal">
                      Structured Learning Roadmap
                    </h4>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {activeTrack.learningRoadmap.map((step) => (
                      <div
                        key={step.stage}
                        className="p-4 bg-ivory border border-charcoal/15 space-y-2"
                      >
                        <div className="flex items-center justify-between border-b border-charcoal/10 pb-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-charcoal-soft">
                            {step.stage}
                          </span>
                          <span className="font-serif text-base font-medium text-charcoal">
                            {step.focus}
                          </span>
                        </div>
                        <ul className="space-y-1.5 pt-1">
                          {step.milestones.map((m) => (
                            <li
                              key={m}
                              className="text-xs text-charcoal-muted leading-relaxed flex items-start gap-1.5"
                            >
                              <span className="text-charcoal/60">·</span>
                              <span>{m}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Relevant Projects + Recommended Next Build */}
                <div className="p-5 bg-ivory border border-charcoal/15 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-charcoal">
                      Relevant Evidence &amp; Next Build
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeTrack.relevantProjects.existing.map((repo) => (
                        <a
                          key={repo.url}
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 border border-charcoal/20 bg-ivory-warm font-mono text-[11px] text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
                        >
                          {repo.label}
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-charcoal/10">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-charcoal-soft mb-1">
                      Recommended Next Project
                    </p>
                    <p className="font-serif text-xl text-charcoal">
                      {activeTrack.relevantProjects.recommendedNext.title}
                    </p>
                    <p className="text-xs sm:text-sm text-charcoal-muted mt-1 leading-relaxed">
                      {activeTrack.relevantProjects.recommendedNext.summary}
                    </p>
                  </div>
                </div>

                {/* Target Roles Footer */}
                <div className="pt-4 border-t border-charcoal/15 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {activeTrack.targetRoles.map((role) => (
                      <span
                        key={role}
                        className="font-mono text-[11px] px-3 py-1 bg-beige/40 border border-beige-muted text-charcoal"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#contact"
                    className="font-mono text-xs uppercase tracking-[0.15em] text-charcoal underline underline-offset-4 hover:text-charcoal-muted transition-colors"
                  >
                    Discuss Opportunities →
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
