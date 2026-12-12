"use client";

import { useState, FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

const INQUIRY_TOPICS = [
  "Software / Backend Internship",
  "Applied AI / ML Opportunity",
  "Quantitative / FinTech Role",
  "Research Collaboration",
  "General Conversation",
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  function handleComposeMail(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${topic}] Reaching out via your portfolio${senderName ? ` — ${senderName}` : ""}`
    );
    const body = encodeURIComponent(
      message ||
        `Hi Kaushal,\n\nI explored your portfolio and would like to connect regarding ${topic}.\n\nBest regards,\n${senderName}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }

  return (
    <footer
      id="contact"
      className="scroll-mt-20 bg-charcoal text-ivory pt-14 sm:pt-16 lg:pt-20 pb-10"
    >
      <div className="editorial-container">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Let’s start a"
          italicSuffix="conversation"
          subtitle="Open to internships, research collaborations, and thoughtful engineering conversations across software, AI, quant, and data."
          light
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 pb-14 border-b border-beige/20 items-start">
          {/* Direct Channels & Social Links */}
          <Reveal className="lg:col-span-6 space-y-7">
            <div className="p-6 border border-beige/25 bg-charcoal-deep/50 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-beige">
                Direct Electronic Mail
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-serif text-2xl sm:text-3xl text-ivory hover:text-beige transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-beige/35 font-mono text-[11px] uppercase tracking-[0.14em] text-beige hover:bg-beige hover:text-charcoal transition-colors"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 border border-beige/25 bg-charcoal-deep/30 hover:border-beige hover:bg-charcoal-deep transition-all duration-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <span className="p-2.5 border border-beige/25 text-beige group-hover:bg-beige group-hover:text-charcoal transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-beige/80 block">
                      LinkedIn
                    </span>
                    <span className="font-serif text-xl text-ivory">
                      kaushal-saini
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-beige transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 border border-beige/25 bg-charcoal-deep/30 hover:border-beige hover:bg-charcoal-deep transition-all duration-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <span className="p-2.5 border border-beige/25 text-beige group-hover:bg-beige group-hover:text-charcoal transition-colors">
                    <Github className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-beige/80 block">
                      GitHub
                    </span>
                    <span className="font-serif text-xl text-ivory">
                      @{PROFILE.githubUsername}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-beige transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-4 gap-y-1.5 text-xs font-mono text-beige/85 pt-1">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-beige shrink-0" />
                {PROFILE.location}
              </span>
              <span className="hidden sm:inline text-beige/50" aria-hidden="true">
                ·
              </span>
              <span>{PROFILE.institution}</span>
            </div>
          </Reveal>

          {/* Mailto Draft Composer */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <form
              onSubmit={handleComposeMail}
              className="border border-beige/25 bg-charcoal-deep/75 p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-beige/20 pb-3">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-beige">
                  Quick Note Composer
                </span>
                <Mail className="w-4 h-4 text-beige/80" />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-beige/85 mb-2">
                  Topic
                </label>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_TOPICS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className={`px-3 py-1.5 font-mono text-[11px] border transition-colors ${
                        topic === item
                          ? "bg-beige text-charcoal border-beige font-medium"
                          : "border-beige/30 text-beige/85 hover:border-beige/70"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="sender-name"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-beige/85 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="sender-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Recruiter, Researcher, or Collaborator"
                  className="w-full bg-charcoal border border-beige/30 px-3.5 py-2.5 text-sm text-ivory placeholder:text-beige/45 focus:outline-none focus:border-beige"
                />
              </div>

              <div>
                <label
                  htmlFor="sender-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-beige/85 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="sender-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context about an internship, research idea, or collaboration..."
                  className="w-full bg-charcoal border border-beige/30 px-3.5 py-2.5 text-sm text-ivory placeholder:text-beige/45 focus:outline-none focus:border-beige resize-none"
                />
              </div>

              <button
                type="submit"
                className="group w-full inline-flex items-center justify-center gap-2 bg-beige text-charcoal px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] font-medium hover:bg-ivory transition-all duration-200"
              >
                <span>Open Email Draft</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>
          </Reveal>
        </div>

        {/* Bottom Colophon */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-beige/75">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js, TypeScript &amp;
            Tailwind CSS.
          </span>
          <a href="#home" className="hover:text-ivory transition-colors">
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
