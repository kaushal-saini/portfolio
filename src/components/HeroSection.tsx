"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 border-b border-charcoal/15"
    >
      <div className="editorial-container">
        {/* Compact Researcher Status Strip */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-8 lg:mb-10 border-b border-charcoal/15"
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-2 h-2 rounded-full bg-charcoal" />
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-charcoal-muted">
              {PROFILE.availability}
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-charcoal-soft">
            <MapPin className="w-3.5 h-3.5" />
            <span>{PROFILE.location}</span>
          </div>
        </motion.div>

        {/* Researcher Split: Portrait Left (5 cols), Introduction Right (7 cols) */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center">
          {/* LEFT: Clean Prominent Portrait Frame */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="max-w-[380px] sm:max-w-[420px] lg:max-w-none mx-auto bg-ivory-paper border border-charcoal/20 p-3 sm:p-3.5">
              <div className="relative aspect-[4/4.2] overflow-hidden bg-beige-light">
                <img
                  src={PROFILE.portrait}
                  alt="Portrait of Kaushal Saini"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="pt-3 pb-0.5 px-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.14em] text-charcoal-muted border-t border-charcoal/10 mt-3">
                <span className="font-medium text-charcoal whitespace-nowrap">{PROFILE.name}</span>
                <span className="whitespace-nowrap">WorldQuant BRAIN · VIT Bhopal</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Structured Researcher Introduction */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-serif text-2xl text-charcoal font-medium">
                  {PROFILE.name}
                </span>
                <span className="hidden sm:inline text-beige-muted" aria-hidden="true">
                  /
                </span>
                <p className="font-mono text-xs tracking-[0.15em] uppercase text-charcoal-soft">
                  {PROFILE.degreeShort}
                </p>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl xl:text-[3.55rem] leading-[1.08] tracking-[-0.015em] text-charcoal font-normal">
                Software, Applied AI{" "}
                <span className="italic text-charcoal/85 sm:whitespace-nowrap">
                  &amp; Quantitative
                </span>{" "}
                Research Explorer
              </h1>
            </div>

            <p className="font-serif italic text-xl sm:text-2xl leading-snug text-charcoal border-l-2 border-beige-muted pl-4">
              “{PROFILE.tagline}”
            </p>

            <p className="text-base sm:text-[1.05rem] text-charcoal-muted leading-[1.7] max-w-2xl">
              {PROFILE.shortIntro}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 bg-charcoal text-ivory px-6 py-3.5 text-xs font-mono uppercase tracking-[0.15em] hover:bg-charcoal-deep transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#career-map"
                className="inline-flex items-center gap-2.5 border border-charcoal/35 bg-ivory-warm px-6 py-3.5 text-xs font-mono uppercase tracking-[0.15em] text-charcoal hover:border-charcoal hover:bg-beige/40 transition-all duration-200 hover:-translate-y-0.5"
              >
                Career Exploration Map
              </a>
            </div>

            {/* Profile & Contact Strip */}
            <div className="pt-4 flex flex-wrap items-center gap-x-7 gap-y-2.5 border-t border-charcoal/15 text-sm">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-charcoal hover:text-charcoal-muted transition-colors"
              >
                <span className="font-mono text-xs uppercase tracking-[0.12em] font-medium">
                  LinkedIn
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-charcoal hover:text-charcoal-muted transition-colors"
              >
                <span className="font-mono text-xs uppercase tracking-[0.12em] font-medium">
                  GitHub (@{PROFILE.githubUsername})
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 text-charcoal hover:text-charcoal-muted transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span className="font-mono text-xs tracking-[0.04em]">
                  {PROFILE.email}
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
