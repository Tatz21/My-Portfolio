"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Atom,
  Blocks,
  Box,
  Braces,
  Cloud,
  Cpu,
  Database,
  Flame,
  Layers,
  Server,
  Smartphone,
  Sparkles,
  Wind,
  Workflow,
} from "lucide-react";
import { portfolioData, type TechCategory, type TechItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const categories: ("All" | TechCategory)[] = [
  "All",
  "Frontend",
  "Backend",
  "Mobile & Apps",
  "Cloud & AI",
];

const categoryVisual: Record<
  TechCategory,
  {
    icon: typeof Atom;
    stroke: string;
    text: string;
  }
> = {
  Frontend: {
    icon: Sparkles,
    stroke: "#38bdf8",
    text: "text-sky-600 dark:text-sky-300",
  },
  Backend: {
    icon: Server,
    stroke: "#818cf8",
    text: "text-indigo-600 dark:text-indigo-300",
  },
  "Mobile & Apps": {
    icon: Smartphone,
    stroke: "#34d399",
    text: "text-emerald-600 dark:text-emerald-300",
  },
  "Cloud & AI": {
    icon: Cloud,
    stroke: "#fbbf24",
    text: "text-amber-600 dark:text-amber-300",
  },
};

function getTechIcon(name: string, category: TechCategory) {
  const lower = name.toLowerCase();
  if (lower.includes("react")) return Atom;
  if (lower.includes("next")) return Layers;
  if (lower.includes("type")) return Braces;
  if (lower.includes("tailwind")) return Wind;
  if (lower.includes("gsap") || lower.includes("motion")) return Flame;
  if (lower.includes("webgl")) return Box;
  if (
    lower.includes("postgres") ||
    lower.includes("prisma") ||
    lower.includes("redis")
  )
    return Database;
  if (lower.includes("docker")) return Blocks;
  if (lower.includes("actions")) return Workflow;
  if (lower.includes("ai") || lower.includes("gemini")) return Cpu;
  return categoryVisual[category].icon;
}

function getMasteryPercent(experience: string, highlight?: boolean) {
  if (experience.includes("4+")) return highlight ? 96 : 90;
  if (experience.includes("3+")) return highlight ? 92 : 85;
  return highlight ? 86 : 78;
}

export function TechStackSection() {
  const { techStack } = portfolioData;
  const [selected, setSelected] = useState<"All" | TechCategory>("All");
  const [focusedTech, setFocusedTech] = useState<TechItem>(techStack[0]);

  const filtered =
    selected === "All"
      ? techStack
      : techStack.filter((item) => item.category === selected);

  const rowA = techStack.slice(0, Math.ceil(techStack.length / 2));
  const rowB = techStack.slice(Math.ceil(techStack.length / 2));

  const focusedMastery = getMasteryPercent(
    focusedTech.experience,
    focusedTech.highlight
  );

  return (
    <section id="tech-stack" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Tech Stacks"
          title="Tools & technologies I build with."
          description="Hover or tap any capsule to inspect proficiency, category, and production mileage."
        />

        {/* Interactive Spotlight Strip (Replaces generic top box) */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-slate-400/20 py-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-ink-muted uppercase">
              Inspecting
            </span>
            <span className="font-display text-lg font-bold text-ink">
              {focusedTech.name}
            </span>
            <span className="rounded-full border border-slate-400/20 px-2.5 py-0.5 font-mono text-xs text-ink-secondary dark:border-white/10">
              {focusedTech.category}
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono text-xs">
            <span className="text-ink-secondary">
              Experience:{" "}
              <strong className="text-ink">{focusedTech.experience}</strong>
            </span>
            <span className="text-sky-600 dark:text-sky-300">
              Mastery: <strong>{focusedMastery}%</strong>
            </span>
          </div>
        </div>

        {/* Dual-direction Velocity Marquee */}
        <div className="marquee-container relative mb-10 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee-left flex w-max gap-3">
            {[...rowA, ...rowA].map((tech, idx) => (
              <div
                key={`a-${tech.name}-${idx}`}
                className="liquid-glass-pill flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-ink sm:text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-sky-400" />
                {tech.name}
              </div>
            ))}
          </div>
          <div className="animate-marquee-right mt-3 flex w-max gap-3">
            {[...rowB, ...rowB].map((tech, idx) => (
              <div
                key={`b-${tech.name}-${idx}`}
                className="liquid-glass-pill flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-ink sm:text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                {tech.name}
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
                  active
                    ? "text-sky-700 dark:text-sky-200"
                    : "text-ink-secondary hover:text-ink"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="tech-tab-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="liquid-glass-pill absolute inset-0 rounded-full"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Sculpted Capsule Matrix with Radial SVG Rings */}
        <motion.div layout className="flex flex-wrap gap-3.5">
          <AnimatePresence mode="popLayout">
            {filtered.map((tech) => {
              const style = categoryVisual[tech.category];
              const Icon = getTechIcon(tech.name, tech.category);
              const mastery = getMasteryPercent(tech.experience, tech.highlight);
              const circumference = 2 * Math.PI * 16;
              const offset = circumference - (mastery / 100) * circumference;
              const isFocused = focusedTech.name === tech.name;

              return (
                <motion.button
                  key={tech.name}
                  type="button"
                  layout
                  onMouseEnter={() => setFocusedTech(tech)}
                  onClick={() => setFocusedTech(tech)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -3, scale: 1.03 }}
                  transition={{ duration: 0.22 }}
                  className={cn(
                    "liquid-glass-pill flex items-center gap-3 rounded-full py-2 pr-5 pl-2.5 text-left transition-all",
                    isFocused &&
                      "ring-2 ring-sky-500/50 dark:ring-sky-400/50"
                  )}
                >
                  {/* Circular Radial Progress + Icon */}
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
                    <svg
                      className="h-10 w-10 -rotate-90"
                      viewBox="0 0 40 40"
                    >
                      <circle
                        cx="20"
                        cy="20"
                        r="16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        className="text-slate-400/20 dark:text-white/10"
                      />
                      <circle
                        cx="20"
                        cy="20"
                        r="16"
                        fill="none"
                        stroke={style.stroke}
                        strokeWidth="2.5"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                      />
                    </svg>
                    <Icon className={cn("absolute h-4 w-4", style.text)} />
                  </div>

                  <div>
                    <p className="font-display text-sm font-bold text-ink">
                      {tech.name}
                    </p>
                    <p className="font-mono text-[11px] text-ink-muted">
                      {tech.experience} · {mastery}%
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
