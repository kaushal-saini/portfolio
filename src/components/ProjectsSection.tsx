"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  GitBranch,
  RefreshCw,
  Star,
} from "lucide-react";
import { FEATURED_PROJECTS, PROFILE, type FeaturedProject } from "@/data/portfolio";
import type { GitHubProfileData } from "@/lib/github";
import { Reveal, SectionHeader } from "./MotionPrimitives";

const CATEGORIES: Array<"All" | FeaturedProject["category"]> = [
  "All",
  "Edge AI & IoT",
  "Backend Systems",
  "Full-Stack",
  "Applied ML & CV",
];

interface ProjectsSectionProps {
  initialGitHub: GitHubProfileData;
}

export function ProjectsSection({ initialGitHub }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | FeaturedProject["category"]
  >("All");
  const [evSlideIndex, setEvSlideIndex] = useState(0);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [showLiveIndex, setShowLiveIndex] = useState(false);
  const [githubData, setGithubData] = useState<GitHubProfileData>(initialGitHub);
  const [refreshing, setRefreshing] = useState(false);

  const visibleProjects =
    selectedCategory === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === selectedCategory);

  const spotlightProject =
    selectedCategory === "All" || visibleProjects.length === 1
      ? visibleProjects[0]
      : null;

  const remaining = spotlightProject
    ? visibleProjects.slice(1)
    : visibleProjects;

  // Avoid orphan column in 2-col grid: pair even count in 2-col grid, render trailing odd project full-width
  const hasTrailingProject = remaining.length > 1 && remaining.length % 2 === 1;
  const gridProjects = hasTrailingProject ? remaining.slice(0, -1) : remaining;
  const trailingProject = hasTrailingProject ? remaining[remaining.length - 1] : null;

  function toggleCardDetails(id: string) {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  async function refreshGitHub() {
    setRefreshing(true);
    try {
      const res = await fetch("/api/github");
      if (res.ok) {
        const json = (await res.json()) as GitHubProfileData;
        setGithubData(json);
      }
    } finally {
      setRefreshing(false);
    }
  }

  return (
    <section
      id="projects"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-20 border-b border-charcoal/15 bg-ivory-warm/35"
    >
      <div className="editorial-container">
        <SectionHeader
          index="03"
          eyebrow="Featured Projects"
          title="Selected builds &"
          italicSuffix="technical practice"
          subtitle="Real repositories inspected from GitHub—spanning Edge AI, Spring Boot systems, Next.js gateways, and Python ML pipelines. Built for practice with transparent status labels."
        />

        {/* Editorial Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 sm:mb-10 pb-4 border-b border-charcoal/15">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 sm:px-4 py-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.13em] transition-colors border ${
                    active
                      ? "bg-charcoal text-ivory border-charcoal"
                      : "bg-ivory text-charcoal-muted border-charcoal/20 hover:border-charcoal hover:text-charcoal"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-charcoal-soft">
            Showing {visibleProjects.length} of {FEATURED_PROJECTS.length} curated works
          </span>
        </div>

        {/* Flagship Full-Width Spotlight */}
        {spotlightProject && (
          <Reveal className="border border-charcoal/20 bg-ivory p-4 sm:p-8 lg:p-10 mb-6 sm:mb-8">
            <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
              {/* Visual / Gallery */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-charcoal-soft">
                    FLAGSHIP · {spotlightProject.index}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] px-2.5 py-1 border border-beige-muted bg-beige/35 text-charcoal">
                    {spotlightProject.status}
                  </span>
                </div>

                {spotlightProject.gallery ? (
                  <div className="border border-charcoal/15 bg-ivory-paper p-1.5 sm:p-2.5 space-y-2.5">
                    <div className="aspect-[16/10] overflow-hidden bg-charcoal-deep">
                      <img
                        src={
                          spotlightProject.gallery[evSlideIndex]?.src ||
                          spotlightProject.image
                        }
                        alt={
                          spotlightProject.gallery[evSlideIndex]?.alt ||
                          spotlightProject.title
                        }
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-opacity duration-300"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-0.5">
                      <div className="flex flex-wrap gap-1.5">
                        {spotlightProject.gallery.map((slide, sIdx) => (
                          <button
                            key={slide.label}
                            type="button"
                            onClick={() => setEvSlideIndex(sIdx)}
                            className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] border transition-colors ${
                              evSlideIndex === sIdx
                                ? "bg-charcoal text-ivory border-charcoal"
                                : "bg-ivory text-charcoal-muted border-charcoal/20 hover:border-charcoal"
                            }`}
                          >
                            {slide.label}
                          </button>
                        ))}
                      </div>
                      <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.14em] text-charcoal-soft">
                        Verified Repo Capture
                      </span>
                    </div>
                  </div>
                ) : spotlightProject.image ? (
                  <div className="border border-charcoal/15 bg-ivory-paper p-1.5 sm:p-2.5">
                    <div className="aspect-[16/9] overflow-hidden bg-charcoal-deep">
                      <img
                        src={spotlightProject.image}
                        alt={spotlightProject.imageAlt || spotlightProject.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="border border-charcoal bg-charcoal text-ivory p-5 sm:p-6 space-y-2.5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-beige mb-2">
                      {spotlightProject.diagramLabel}
                    </p>
                    {spotlightProject.diagramNodes?.map((node, nIdx) => (
                      <div
                        key={node}
                        className="flex items-center gap-3 px-3 py-2 bg-charcoal-deep border border-beige/20 text-xs font-mono text-ivory"
                      >
                        <span className="text-beige">0{nIdx + 1}</span>
                        <span className="h-3 w-px bg-beige/30" />
                        <span>{node}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {spotlightProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 bg-ivory-paper border border-charcoal/12 text-charcoal-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-charcoal-soft mb-1.5">
                    {spotlightProject.category} · {spotlightProject.subtitle}
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight mb-3">
                    {spotlightProject.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-charcoal-muted mb-5">
                    {spotlightProject.summary}
                  </p>

                  <div className="border-t border-charcoal/10 pt-4 mb-4">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-charcoal-soft mb-2.5">
                      Key Implemented Features
                    </h4>
                    <ul className="space-y-2">
                      {spotlightProject.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-charcoal/90 leading-relaxed"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-beige-muted shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-charcoal/10 pt-4">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-charcoal-soft mb-1.5">
                      Technical Challenge Explored
                    </h4>
                    <p className="text-sm leading-relaxed text-charcoal-muted">
                      {spotlightProject.technicalChallenge}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-charcoal/15 flex flex-wrap items-center gap-3">
                  <a
                    href={spotlightProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 bg-charcoal text-ivory px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] hover:bg-charcoal-deep transition-all duration-200 hover:-translate-y-0.5"
                  >
                    Source on GitHub
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  {spotlightProject.liveUrl && (
                    <a
                      href={spotlightProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 border border-charcoal/30 bg-beige/30 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-charcoal hover:bg-beige/60 transition-all duration-200 hover:-translate-y-0.5"
                    >
                      Live Simulation Demo
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Symmetric 2-Column Editorial Grid */}
        {gridProjects.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            {gridProjects.map((project, idx) => {
              const isExpanded = !!expandedCards[project.id];
              return (
                <Reveal
                  key={project.id}
                  delay={idx * 0.04}
                  className="group border border-charcoal/15 bg-ivory p-5 sm:p-7 flex flex-col justify-between hover:border-charcoal/40 transition-all duration-300"
                >
                  <div className="space-y-4">
                    {/* Card top meta */}
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-charcoal/10">
                      <span className="font-mono text-xs tracking-[0.16em] text-charcoal-soft">
                        {project.index} · {project.category.toUpperCase()}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border border-beige-muted bg-beige/25 text-charcoal">
                        {project.status}
                      </span>
                    </div>

                    {/* Unified-contrast visual preview (consistent height across cards) */}
                    {project.image ? (
                      <div className="border border-charcoal/20 bg-charcoal-deep p-2 overflow-hidden h-[196px]">
                        <img
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-left-top"
                        />
                      </div>
                    ) : (
                      <div className="border border-charcoal bg-charcoal text-ivory p-4 sm:p-5 min-h-[196px] flex flex-col justify-between">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-beige">
                          {project.diagramLabel || "Architecture Flow"}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-ivory my-auto py-2">
                          {project.diagramNodes?.map((node, nIdx) => (
                            <span key={node} className="inline-flex items-center gap-1.5">
                              <span className="px-2.5 py-1 bg-charcoal-deep border border-beige/25 text-ivory">
                                {node}
                              </span>
                              {nIdx < (project.diagramNodes?.length ?? 0) - 1 && (
                                <span className="text-beige">→</span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Title & summary */}
                    <div>
                      <p className="font-mono text-[11px] text-charcoal-soft mb-1">
                        {project.subtitle}
                      </p>
                      <h3 className="font-serif text-2xl sm:text-[1.7rem] text-charcoal leading-snug mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-charcoal-muted">
                        {project.summary}
                      </p>
                    </div>

                    {/* Stack */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[10px] px-2.5 py-1 bg-ivory-paper border border-charcoal/12 text-charcoal-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Technical Notes */}
                    {isExpanded && (
                      <div className="pt-4 border-t border-charcoal/12 space-y-3.5">
                        <div>
                          <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-charcoal-soft mb-2">
                            Key Implemented Features
                          </h4>
                          <ul className="space-y-1.5">
                            {project.features.map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2 text-xs sm:text-sm text-charcoal/90 leading-relaxed"
                              >
                                <span className="mt-1.5 w-1 h-1 rounded-full bg-charcoal shrink-0" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-charcoal-soft mb-1">
                            Technical Challenge Explored
                          </h4>
                          <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                            {project.technicalChallenge}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card footer actions */}
                  <div className="mt-5 pt-4 border-t border-charcoal/12 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-charcoal text-ivory px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.13em] hover:bg-charcoal-deep transition-colors"
                      >
                        GitHub
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      {project.secondaryRepoUrls?.map((repo) => (
                        <a
                          key={repo.url}
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 border border-charcoal/20 px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-charcoal-muted hover:text-charcoal hover:border-charcoal transition-colors"
                        >
                          {repo.label}
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleCardDetails(project.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-charcoal-muted hover:text-charcoal transition-colors"
                    >
                      {isExpanded ? "Hide Notes" : "Technical Notes"}
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* Full-width compact strip for trailing odd project (e.g., LifeMart In Progress) */}
        {trailingProject && (
          <Reveal className="mt-6 border border-charcoal/15 bg-ivory p-5 sm:p-7">
            <div className="grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-2.5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs tracking-[0.16em] text-charcoal-soft">
                    {trailingProject.index} · {trailingProject.category.toUpperCase()}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 border border-beige-muted bg-beige/30 text-charcoal">
                    {trailingProject.status}
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-charcoal">
                  {trailingProject.title}
                </h3>
                <p className="text-sm leading-relaxed text-charcoal-muted">
                  {trailingProject.summary}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {trailingProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-2.5 py-1 bg-ivory-paper border border-charcoal/12 text-charcoal-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-4 lg:border-l lg:border-charcoal/12 lg:pl-6">
                <div className="space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-charcoal-soft">
                    {trailingProject.diagramLabel}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-charcoal">
                    {trailingProject.diagramNodes?.map((node, nIdx) => (
                      <span key={node} className="inline-flex items-center gap-1.5">
                        <span className="px-2 py-1 bg-ivory-warm border border-charcoal/15">
                          {node}
                        </span>
                        {nIdx < (trailingProject.diagramNodes?.length ?? 0) - 1 && (
                          <span className="text-charcoal-soft">→</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-charcoal/10">
                  <a
                    href={trailingProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-charcoal text-ivory px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.13em] hover:bg-charcoal-deep transition-colors"
                  >
                    GitHub
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => toggleCardDetails(trailingProject.id)}
                    aria-expanded={!!expandedCards[trailingProject.id]}
                    className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-charcoal-muted hover:text-charcoal transition-colors"
                  >
                    {expandedCards[trailingProject.id] ? "Hide Notes" : "Technical Notes"}
                    {expandedCards[trailingProject.id] ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {expandedCards[trailingProject.id] && (
              <div className="mt-5 pt-4 border-t border-charcoal/12 grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-charcoal-soft mb-2">
                    Key Implemented Features
                  </h4>
                  <ul className="space-y-1.5">
                    {trailingProject.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs sm:text-sm text-charcoal/90 leading-relaxed"
                      >
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-charcoal shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-charcoal-soft mb-1">
                    Technical Challenge Explored
                  </h4>
                  <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                    {trailingProject.technicalChallenge}
                  </p>
                </div>
              </div>
            )}
          </Reveal>
        )}

        {/* Live GitHub Public API Repository Index */}
        <Reveal className="mt-8 border border-charcoal/20 bg-ivory p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <GitBranch className="w-4 h-4 text-charcoal" />
                <h3 className="font-serif text-2xl text-charcoal">
                  Live GitHub Public Repository Feed
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-charcoal-muted">
                Retrieved directly from GitHub&apos;s public API for{" "}
                <span className="font-mono">@{PROFILE.githubUsername}</span> (excluding archived
                portfolio and pure forks; never fabricated).
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={refreshGitHub}
                disabled={refreshing}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-charcoal/25 font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal hover:bg-ivory-warm transition-colors disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
                />
                {refreshing ? "Syncing" : "Sync API"}
              </button>
              <button
                type="button"
                onClick={() => setShowLiveIndex((prev) => !prev)}
                aria-expanded={showLiveIndex}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-charcoal text-ivory font-mono text-[11px] uppercase tracking-[0.14em] hover:bg-charcoal-deep transition-colors"
              >
                {showLiveIndex ? "Hide Feed" : "Inspect Live Index"}
                {showLiveIndex ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {showLiveIndex && (
            <div className="mt-6 pt-6 border-t border-charcoal/15">
              {githubData.status === "live" && githubData.repos.length > 0 ? (
                <>
                  <div className="flex flex-wrap gap-6 mb-5 font-mono text-xs text-charcoal-muted">
                    {githubData.publicReposCount !== null && (
                      <span>Public Repos: {githubData.publicReposCount}</span>
                    )}
                    {githubData.followers !== null && (
                      <span>Followers: {githubData.followers}</span>
                    )}
                    <span>Displayed Non-Fork Repos: {githubData.repos.length}</span>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {githubData.repos.map((repo) => (
                      <a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group p-4 border border-charcoal/15 bg-ivory-warm/50 hover:bg-ivory-warm hover:border-charcoal/35 transition-colors flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <span className="font-mono text-xs font-medium text-charcoal break-all group-hover:underline">
                              {repo.name}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-charcoal-soft" />
                          </div>
                          <p className="text-xs text-charcoal-muted leading-relaxed line-clamp-2 mb-3">
                            {repo.description || "Practice repository on GitHub."}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-charcoal/10 font-mono text-[10px] uppercase tracking-[0.12em] text-charcoal-soft">
                          <span>{repo.language || "Multi / Docs"}</span>
                          <span className="inline-flex items-center gap-1">
                            <Star className="w-3 h-3" />
                            {repo.stargazers_count}
                          </span>
                          <span>
                            {new Date(repo.pushed_at).toLocaleDateString("en-US", {
                              month: "short",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </>
              ) : (
                <div className="p-4 border border-beige-muted bg-ivory-warm text-sm text-charcoal-muted">
                  Live GitHub API data is temporarily unavailable (rate limit or offline build).
                  Visit{" "}
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-charcoal font-medium"
                  >
                    github.com/{PROFILE.githubUsername}
                  </a>{" "}
                  directly for real-time repository activity.
                </div>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
