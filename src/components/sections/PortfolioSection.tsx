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
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CaseStudyModal } from "@/components/ui/CaseStudyModal";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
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
    <section id="portfolio" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          title="Case studies, career impact & shipped apps."
          description="Deep dives into flagship products, engineering roles I've held, and the full catalog of apps and websites I've built."
        />

        {/* Part 1: Featured Case Studies — 3D Tilted Browser Windows */}
        <div className="mb-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink sm:text-2xl">
              <Layers className="h-5 w-5 text-sky-500 dark:text-sky-300" />
              Featured Case Studies
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              Click any window for screenshots &amp; architecture
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {caseStudies.map((study, idx) => (
              <motion.div
                key={study.id}
                layoutId={`case-study-${study.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setActiveStudy(study)}
                className="liquid-glass group cursor-pointer overflow-hidden rounded-3xl shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-white/10 bg-slate-900/90 px-3.5 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="rounded-md bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                    {study.id}.app
                  </span>
                  <div
                    className="flex items-center gap-1.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={study.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${study.title} GitHub`}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${study.title} Live Link`}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                  <img
                    src={study.coverImage}
                    alt={study.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  <span className="liquid-glass-pill absolute top-3 right-3 rounded-full px-2.5 py-0.5 font-mono text-[10px] text-white tabular-nums">
                    {study.year}
                  </span>
                </div>

                <div className="bg-slate-950/85 p-5 text-white">
                  <p className="font-mono text-[11px] text-sky-300">
                    {study.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold">
                    {study.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-300">
                    {study.tagline}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 tabular-nums">
                    <div className="flex gap-3 font-mono text-[11px]">
                      {study.metrics.slice(0, 2).map((m) => (
                        <span key={m.label} className="text-slate-400">
                          <strong className="text-white">{m.value}</strong>{" "}
                          {m.label}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-sky-300">
                      Open
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part 2: Job Experience — Expandable Liquid Glass Cards */}
        <div className="mb-20">
          <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-ink sm:text-2xl">
            <Briefcase className="h-5 w-5 text-indigo-500 dark:text-indigo-300" />
            Job Experience
          </h2>

          <div className="space-y-4">
            {experience.map((job) => {
              const isOpen = expandedExp === job.id;
              return (
                <LiquidGlassCard
                  key={job.id}
                  tilt={false}
                  glowColor="indigo"
                  onClick={() => setExpandedExp(isOpen ? "" : job.id)}
                  className="p-5 sm:p-6"
                >
                  <div className="grid w-full gap-2 sm:grid-cols-12 sm:items-center">
                    <span className="font-mono text-xs font-semibold text-indigo-600 tabular-nums sm:col-span-3 dark:text-indigo-300">
                      {job.period}
                    </span>
                    <div className="sm:col-span-7">
                      <h3 className="font-display text-lg font-bold text-ink">
                        {job.role}{" "}
                        <span className="font-medium text-ink-secondary">
                          @ {job.company}
                        </span>
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-ink-muted">
                        {job.type} · {job.location}
                      </p>
                    </div>
                    <div className="flex justify-end sm:col-span-2">
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="liquid-glass-pill flex h-8 w-8 items-center justify-center rounded-full text-ink-secondary"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.span>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 border-t border-[var(--border-hairline)] pt-4 sm:pl-[25%]">
                          <p className="text-sm text-ink-secondary">
                            {job.summary}
                          </p>
                          <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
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
                                className="liquid-glass-pill rounded-full px-3 py-0.5 font-mono text-xs text-ink-secondary"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </LiquidGlassCard>
              );
            })}
          </div>
        </div>

        {/* Part 3: All Apps & Websites — 3D Liquid Glass Launcher Tiles */}
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink sm:text-2xl">
              <FolderGit2 className="h-5 w-5 text-emerald-500 dark:text-emerald-300" />
              All Apps &amp; Websites
            </h2>

            <div className="flex flex-wrap gap-2">
              {appFilters.map((filter) => {
                const active = appFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setAppFilter(filter)}
                    className={cn(
                      "relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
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

          <motion.div layout className="grid gap-4 sm:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredApps.map((app) => (
                <motion.div
                  key={app.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.22 }}
                >
                  <LiquidGlassCard tilt glowColor="emerald" className="p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <div className="liquid-glass-pill flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 via-indigo-500/20 to-emerald-500/20 font-display text-base font-bold text-ink">
                          {app.name.slice(0, 2).toUpperCase()}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-base font-bold text-ink">
                              {app.name}
                            </h3>
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-600 dark:text-emerald-300">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              {app.status}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-ink-secondary">
                            {app.description}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {app.stack.map((t) => (
                              <span
                                key={t}
                                className="font-mono text-[10px] text-ink-muted"
                              >
                                #{t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <a
                          href={app.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Visit ${app.name}`}
                          className="liquid-glass-pill flex h-9 w-9 items-center justify-center rounded-xl text-sky-600 transition-transform hover:scale-105 dark:text-sky-300"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                        {app.repoUrl && (
                          <a
                            href={app.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${app.name} Source`}
                            className="font-mono text-[10px] text-ink-muted hover:text-ink"
                          >
                            src
                          </a>
                        )}
                      </div>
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
