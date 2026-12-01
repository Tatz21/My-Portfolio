"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Layers,
} from "lucide-react";
import {
  portfolioData,
  type AppCategory,
  type CaseStudy,
} from "@/data/portfolio";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CaseStudyModal } from "@/components/ui/CaseStudyModal";
import { cn } from "@/lib/utils";

const appFilters: ("All" | AppCategory)[] = [
  "All",
  "Web Apps",
  "Mobile & Desktop",
  "Websites",
];

export function PortfolioSection() {
  const { caseStudies, experience, appsAndWebsites } = portfolioData;
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [expandedExp, setExpandedExp] = useState<string>(
    experience[0]?.id ?? ""
  );
  const [appFilter, setAppFilter] = useState<"All" | AppCategory>("All");

  const filteredApps =
    appFilter === "All"
      ? appsAndWebsites
      : appsAndWebsites.filter((app) => app.category === appFilter);

  return (
    <section id="portfolio" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Portfolio & Experience"
          title="Case studies, career impact & shipped apps."
          description="Deep dives into flagship products, engineering roles I've held, and the full catalog of apps and websites I've built."
        />

        {/* Part 1: Featured Case Studies */}
        <div className="mb-20">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-ink sm:text-2xl">
              <Layers className="h-5 w-5 text-sky-500 dark:text-sky-300" />
              Featured Case Studies
            </h3>
            <span className="font-mono text-xs text-ink-muted">
              Click any card for screenshots &amp; architecture
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {caseStudies.map((study, idx) => (
              <motion.div
                key={study.id}
                layoutId={`case-study-${study.id}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <LiquidGlassCard
                  tilt
                  glowColor="cyan"
                  onClick={() => setActiveStudy(study)}
                  className="flex h-full flex-col justify-between p-5"
                >
                  <div>
                    {/* Screenshot Preview */}
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-400/20 bg-slate-950">
                      <img
                        src={study.coverImage}
                        alt={study.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="liquid-glass-pill absolute top-3 left-3 rounded-full px-3 py-1 font-mono text-[11px] font-medium text-white">
                        {study.year} · {study.category}
                      </span>
                    </div>

                    <div className="mt-5">
                      <h4 className="font-display text-xl font-bold text-ink">
                        {study.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {study.tagline}
                      </p>
                    </div>

                    {/* Key Metrics Strip */}
                    <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-slate-400/15 bg-slate-500/5 p-3 dark:border-white/10 dark:bg-white/5">
                      {study.metrics.map((m) => (
                        <div key={m.label} className="text-center">
                          <p className="font-display text-sm font-bold text-ink">
                            {m.value}
                          </p>
                          <p className="text-[10px] text-ink-muted">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-400/15 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-300">
                      Read Case Study
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>

                    <div
                      className="flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={study.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${study.title} GitHub`}
                        className="rounded-full p-1.5 text-ink-muted transition-colors hover:text-ink"
                      >
                        <GitBranch className="h-4 w-4" />
                      </a>
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${study.title} Live Link`}
                        className="rounded-full p-1.5 text-ink-muted transition-colors hover:text-ink"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </LiquidGlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part 2: Job Experience */}
        <div className="mb-20">
          <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-ink sm:text-2xl">
            <Briefcase className="h-5 w-5 text-indigo-500 dark:text-indigo-300" />
            Job Experience
          </h3>

          <div className="space-y-4">
            {experience.map((job) => {
              const isOpen = expandedExp === job.id;
              return (
                <LiquidGlassCard
                  key={job.id}
                  glowColor="indigo"
                  onClick={() => setExpandedExp(isOpen ? "" : job.id)}
                  className="p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-indigo-600 dark:text-indigo-300">
                        <span>{job.period}</span>
                        <span>·</span>
                        <span>{job.type}</span>
                        <span>·</span>
                        <span>{job.location}</span>
                      </div>
                      <h4 className="mt-1.5 font-display text-lg font-bold text-ink sm:text-xl">
                        {job.role}{" "}
                        <span className="font-medium text-ink-secondary">
                          @ {job.company}
                        </span>
                      </h4>
                    </div>

                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="liquid-glass-pill flex h-9 w-9 items-center justify-center rounded-full text-ink-secondary"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.span>
                  </div>

                  <p className="mt-3 text-sm text-ink-secondary">
                    {job.summary}
                  </p>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-4 space-y-2 border-t border-slate-400/15 pt-4 text-sm text-ink-secondary">
                          {job.achievements.map((ach) => (
                            <li key={ach} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500 dark:bg-sky-300" />
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {job.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-slate-400/20 px-3 py-1 font-mono text-xs text-ink-muted dark:border-white/10"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </LiquidGlassCard>
              );
            })}
          </div>
        </div>

        {/* Part 3: All Apps & Websites */}
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-ink sm:text-2xl">
              <FolderGit2 className="h-5 w-5 text-emerald-500 dark:text-emerald-300" />
              All Apps &amp; Websites
            </h3>

            <div className="flex flex-wrap gap-2">
              {appFilters.map((filter) => {
                const active = appFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setAppFilter(filter)}
                    className={cn(
                      "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                      active
                        ? "text-emerald-700 dark:text-emerald-200"
                        : "text-ink-secondary hover:text-ink"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="apps-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                        className="liquid-glass-pill absolute inset-0 rounded-full"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredApps.map((app) => (
                <motion.div
                  key={app.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                >
                  <LiquidGlassCard glowColor="emerald" className="h-full p-5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-[11px] text-ink-muted">
                        {app.category}
                      </span>
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                        {app.status}
                      </span>
                    </div>

                    <h4 className="mt-3 font-display text-lg font-bold text-ink">
                      {app.name}
                    </h4>
                    <p className="mt-1.5 text-sm text-ink-secondary">
                      {app.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {app.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-slate-400/20 px-2.5 py-0.5 font-mono text-[11px] text-ink-muted dark:border-white/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-3 border-t border-slate-400/15 pt-3 text-xs font-semibold">
                      <a
                        href={app.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sky-600 hover:underline dark:text-sky-300"
                      >
                        Visit
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      {app.repoUrl && (
                        <a
                          href={app.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink"
                        >
                          <GitBranch className="h-3.5 w-3.5" />
                          Code
                        </a>
                      )}
                    </div>
                  </LiquidGlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <CaseStudyModal
        study={activeStudy}
        onClose={() => setActiveStudy(null)}
      />
    </section>
  );
}
