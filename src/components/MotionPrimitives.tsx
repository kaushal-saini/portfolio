"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  italicSuffix?: string;
  subtitle?: string;
  light?: boolean;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  italicSuffix,
  subtitle,
  light = false,
}: SectionHeaderProps) {
  return (
    <Reveal className="mb-10 lg:mb-12">
      <div
        className={`flex items-center gap-3.5 pb-3.5 border-b ${
          light ? "border-beige/30" : "border-charcoal/15"
        }`}
      >
        <span
          className={`font-mono text-xs tracking-[0.18em] uppercase ${
            light ? "text-beige" : "text-charcoal-soft"
          }`}
        >
          {index}
        </span>
        <span
          className={`h-px w-7 ${light ? "bg-beige/45" : "bg-charcoal/25"}`}
          aria-hidden="true"
        />
        <span
          className={`font-mono text-xs tracking-[0.16em] uppercase ${
            light ? "text-beige" : "text-charcoal-muted"
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <div className="mt-6 grid lg:grid-cols-12 gap-5 lg:gap-8 items-end">
        <h2
          className={`lg:col-span-7 font-serif text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.08] tracking-[-0.01em] font-normal ${
            light ? "text-ivory" : "text-charcoal"
          }`}
        >
          {title}{" "}
          {italicSuffix && (
            <span
              className={`italic font-normal ${
                light ? "text-beige" : "text-charcoal/80"
              }`}
            >
              {italicSuffix}
            </span>
          )}
        </h2>
        {subtitle && (
          <p
            className={`lg:col-span-5 text-sm sm:text-[0.95rem] leading-relaxed ${
              light ? "text-beige/90" : "text-charcoal-muted"
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </Reveal>
  );
}
