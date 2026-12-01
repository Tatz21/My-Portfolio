"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GitBranch,
  X,
} from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  const [shotState, setShotState] = useState<{ id: string; index: number }>({
    id: "",
    index: 0,
  });

  const shotIndex = study && shotState.id === study.id ? shotState.index : 0;
  const setShotIndex = (updater: (prev: number) => number) => {
    if (!study) return;
    setShotState((prev) => ({
      id: study.id,
      index: updater(prev.id === study.id ? prev.index : 0),
    }));
  };

  useEffect(() => {
    if (!study) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            layoutId={`case-study-${study.id}`}
            onClick={(e) => e.stopPropagation()}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="liquid-glass relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="liquid-glass-pill absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full text-ink transition-transform hover:scale-105"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="pr-12">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-sky-600 dark:text-sky-300">
                <span>{study.category}</span>
                <span>·</span>
                <span>{study.year}</span>
                <span>·</span>
                <span>{study.role}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-4xl">
                {study.title}
              </h3>
              <p className="mt-1 text-sm text-ink-secondary sm:text-base">
                {study.tagline}
              </p>
            </div>

            {/* Interactive Screenshot Gallery */}
            <div className="relative mt-6 overflow-hidden rounded-2xl border border-slate-400/20 bg-slate-950/80">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={study.screenshots[shotIndex]?.src}
                    src={study.screenshots[shotIndex]?.src}
                    alt={study.screenshots[shotIndex]?.caption}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>

              {study.screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() =>
                      setShotIndex((prev) =>
                        prev === 0 ? study.screenshots.length - 1 : prev - 1
                      )
                    }
                    className="liquid-glass-pill absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() =>
                      setShotIndex(
                        (prev) => (prev + 1) % study.screenshots.length
                      )
                    }
                    className="liquid-glass-pill absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}

              <div className="flex items-center justify-between border-t border-white/10 bg-slate-950/75 px-4 py-2.5 text-xs text-slate-300">
                <span>{study.screenshots[shotIndex]?.caption}</span>
                <span className="font-mono text-slate-400">
                  {shotIndex + 1} / {study.screenshots.length}
                </span>
              </div>
            </div>

            {/* Impact Metrics */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {study.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-slate-400/15 bg-slate-500/5 p-4 text-center dark:border-white/10 dark:bg-white/5"
                >
                  <p className="font-display text-xl font-bold text-ink sm:text-2xl">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Problem / Solution / Architecture */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-400/15 p-4 dark:border-white/10">
                <h4 className="font-mono text-xs font-semibold tracking-wider text-rose-500 uppercase dark:text-rose-300">
                  Problem
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {study.problem}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-400/15 p-4 dark:border-white/10">
                <h4 className="font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-300">
                  Solution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {study.solution}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-400/15 p-4 dark:border-white/10">
                <h4 className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-300">
                  Architecture
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {study.architecture}
                </p>
              </div>
            </div>

            {/* Tech Stack & Links */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-400/15 pt-5">
              <div className="flex flex-wrap gap-2">
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-400/20 px-3 py-1 font-mono text-xs text-ink-secondary dark:border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={study.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-ink"
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  Source
                </a>
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 px-5 py-2 text-xs font-semibold text-white shadow-md shadow-sky-500/25"
                >
                  Live Demo
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
