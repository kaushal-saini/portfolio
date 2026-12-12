"use client";

import { Award, CheckCircle2, Compass } from "lucide-react";
import { CREDENTIALS, SKILLS } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function SkillsCredentialsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-20 border-b border-charcoal/15 bg-ivory-warm/40"
    >
      <div className="editorial-container">
        <SectionHeader
          index="05"
          eyebrow="Skills, Technologies & Credentials"
          title="Capabilities practiced &"
          italicSuffix="verified milestones"
          subtitle="Separating technologies actively applied in repositories from skills currently being deepened, alongside verified credentials."
        />

        {/* Skills Matrix — balanced 2x2 grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {SKILLS.map((group, idx) => (
            <Reveal
              key={group.category}
              delay={idx * 0.06}
              className="border border-charcoal/15 bg-ivory p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-charcoal/10">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-charcoal">
                    {group.category}
                  </span>
                  {group.tier === "learning" ? (
                    <Compass className="w-4 h-4 text-charcoal-soft" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-charcoal" />
                  )}
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-charcoal-muted mb-6">
                  {group.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`px-3 py-1.5 text-xs font-mono border ${
                        group.tier === "learning"
                          ? "border-beige-muted bg-beige/20 text-charcoal-muted"
                          : "border-charcoal/18 bg-ivory-warm text-charcoal"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Certifications & Achievements */}
        <div id="credentials" className="scroll-mt-24">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-charcoal-soft pb-3 mb-8 border-b border-charcoal/15">
            Certifications &amp; Verified Activities
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {CREDENTIALS.map((cred, idx) => (
              <Reveal
                key={cred.title}
                delay={idx * 0.06}
                className="border border-charcoal/15 bg-ivory p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 bg-beige/35 border border-beige-muted text-charcoal">
                    {cred.kind}
                  </span>
                  <Award className="w-4 h-4 text-charcoal-soft" />
                </div>

                <div>
                  <h4 className="font-serif text-2xl text-charcoal leading-snug">
                    {cred.title}
                  </h4>
                  <p className="text-xs font-mono uppercase tracking-[0.12em] text-charcoal-soft mt-1.5">
                    {cred.issuer} · {cred.date}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-charcoal-muted">
                  {cred.detail}
                </p>

                {cred.credentialId && (
                  <p className="pt-3 border-t border-charcoal/10 font-mono text-[11px] text-charcoal-soft">
                    Credential ID: <span className="text-charcoal">{cred.credentialId}</span>
                  </p>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
