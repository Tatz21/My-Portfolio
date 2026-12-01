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
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { cn } from "@/lib/utils";

const categories: ("All" | TechCategory)[] = [
  "All",
  "Frontend",
  "Backend",
  "Mobile & Apps",
  "Cloud & AI",
];

const categoryColors: Record<
  TechCategory,
  { glow: "cyan" | "indigo" | "emerald" | "amber"; text: string }
> = {
  Frontend: { glow: "cyan", text: "text-sky-600 dark:text-sky-300" },
  Backend: { glow: "indigo", text: "text-indigo-600 dark:text-indigo-300" },
  "Mobile & Apps": {
    glow: "emerald",
    text: "text-emerald-600 dark:text-emerald-300",
  },
  "Cloud & AI": { glow: "amber", text: "text-amber-600 dark:text-amber-300" },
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
  if (category === "Backend") return Server;
  if (category === "Mobile & Apps") return Smartphone;
  if (category === "Cloud & AI") return Cloud;
  return Sparkles;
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

  return (
    <section id="tech-stack" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          title="Tools & technologies I build with."
          description="Hover or tap any 3D Liquid Glass card to inspect category, mileage, and core architecture tools."
        />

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

        {/* Active Tech Spotlight Bar */}
        <LiquidGlassCard glowColor="cyan" className="mb-8 p-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-sky-600 uppercase dark:text-sky-300">
                Active
              </span>
              <span className="font-display text-lg font-bold text-ink">
                {focusedTech.name}
              </span>
              <span className="liquid-glass-pill rounded-full px-3 py-0.5 font-mono text-xs text-ink-secondary">
                {focusedTech.category}
              </span>
            </div>
            <span className="font-mono text-xs font-semibold text-ink-secondary tabular-nums">
              Production Mileage: {focusedTech.experience}
            </span>
          </div>
        </LiquidGlassCard>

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
                  "relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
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

        {/* 3D Animated Liquid Glass Tech Cards */}
        <motion.div
          layout
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((tech) => {
              const Icon = getTechIcon(tech.name, tech.category);
              const style = categoryColors[tech.category];
              return (
                <motion.div
                  key={tech.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                  onMouseEnter={() => setFocusedTech(tech)}
                  onClick={() => setFocusedTech(tech)}
                >
                  <LiquidGlassCard
                    tilt
                    glowColor={style.glow}
                    className="h-full cursor-pointer p-4 sm:p-5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={cn(
                          "liquid-glass-pill flex h-10 w-10 items-center justify-center rounded-2xl",
                          style.text
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      {tech.highlight && (
                        <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-sky-600 dark:text-sky-300">
                          Core
                        </span>
                      )}
                    </div>
                    <p className="mt-4 font-display text-base font-bold text-ink">
                      {tech.name}
                    </p>
                    <div className="mt-1 flex items-center justify-between font-mono text-[11px] text-ink-muted">
                      <span>{tech.category}</span>
                      <span className="tabular-nums">{tech.experience}</span>
                    </div>
                  </LiquidGlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
