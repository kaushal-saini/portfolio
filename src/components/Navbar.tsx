"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Github } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Explore", href: "#explore" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Career Map", href: "#career-map" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-md border-b border-charcoal/15 py-3 shadow-[0_1px_12px_rgba(37,37,34,0.04)]"
          : "bg-ivory/80 backdrop-blur-sm border-b border-charcoal/10 py-4"
      }`}
    >
      <div className="editorial-container flex items-center justify-between gap-6">
        {/* Left: Name / Researcher Identity */}
        <a
          href="#home"
          className="group flex items-baseline gap-2.5 shrink-0 focus:outline-none"
          aria-label="Kaushal Saini Home"
        >
          <span className="font-serif text-2xl tracking-tight text-charcoal font-medium">
            Kaushal Saini
          </span>
          <span className="hidden xl:inline font-mono text-[11px] uppercase tracking-[0.18em] text-charcoal-soft group-hover:text-charcoal transition-colors">
            · Research &amp; Engineering
          </span>
        </a>

        {/* Right: Navigation + GitHub CTA grouped cleanly */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-7">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-3.5 xl:gap-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[13px] xl:text-[13.5px] font-medium tracking-[0.01em] text-charcoal/85 hover:text-charcoal transition-colors py-1 whitespace-nowrap after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-charcoal hover:after:w-full after:transition-all after:duration-250"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <span className="h-4 w-px bg-charcoal/20" aria-hidden="true" />

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] px-4 py-2 bg-charcoal text-ivory hover:bg-charcoal-deep transition-all duration-200 hover:-translate-y-0.5 shrink-0"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Tablet / Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-charcoal border border-charcoal/20 bg-ivory hover:bg-ivory-warm transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-ivory border-b border-charcoal/15 px-6 py-6 shadow-md">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-2xl text-charcoal hover:text-charcoal-muted transition-colors border-b border-charcoal/10 pb-2"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] px-4 py-2.5 bg-charcoal text-ivory"
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] px-4 py-2.5 border border-charcoal/30 text-charcoal"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
