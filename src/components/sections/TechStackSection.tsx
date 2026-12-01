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
import { portfolioData, type TechCategory } from "@/data/portfolio";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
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
    badgeClass: string;
    barClass: string;
    glow: "cyan" | "indigo" | "emerald" | "amber";
  }
> = {
  Frontend: {
    icon: Sparkles,
    badgeClass:
      "bg-sky-500/15 text-sky-600 ring-sky-500/30 dark:text-sky-300 dark:ring-sky-400/30",
    barClass: "from-sky-400 to-cyan-500",
    glow: "cyan",
  },
  Backend: {
    icon: Server,
    badgeClass:
      "bg-indigo-500/15 text-indigo-600 ring-indigo-500/30 dark:text-indigo-300 dark:ring-indigo-400/30",
    barClass: "from-indigo-400 to-violet-500",
    glow: "indigo",
  },
  "Mobile & Apps": {
    icon: Smartphone,
    badgeClass:
      "bg-emerald-500/15 text-emerald-600 ring-emerald-500/30 dark:text-emerald-300 dark:ring-emerald-400/30",
    barClass: "from-emerald-400 to-teal-500",
    glow: "emerald",
  },
  "Cloud & AI": {
    icon: Cloud,
    badgeClass:
      "bg-amber-500/15 text-amber-600 ring-amber-500/30 dark:text-amber-300 dark:ring-amber-400/30",
    barClass: "from-amber-400 to-orange-500",
    glow: "amber",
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
  if (lower.includes("postgres") || lower.includes("prisma") || lower.includes("redis"))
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
  const [selected, setSelected] = useState<"All" | TechCategory>("All");
  const { techStack } = portfolioData;

  const filtered =
    selected === "All"
      ? techStack
      : techStack.filter((item) => item.category === selected);

  const coreStack = techStack.filter((t) => t.highlight);
  const rowA = techStack.slice(0, Math.ceil(techStack.length / 2));
  const rowB = techStack.slice(Math.ceil(techStack.length / 2));

  return (
    <section id="tech-stack" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Tech Stacks"
          title="Tools & technologies I build with."
          description="A curated engineering & motion toolkit — from 60fps WebGL & GSAP choreography to type-safe backends and native-feeling apps."
        />

        {/* Core Daily Drivers Showcase */}
        <LiquidGlassCard glowColor="cyan" className="mb-10 p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-300">
              Daily Drivers · Core Stack
            </span>
            <span className="font-mono text-xs text-ink-muted">
              {coreStack.length} primary technologies
            </span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {coreStack.map((tech) => {
              const Icon = getTechIcon(tech.name, tech.category);
              const style = categoryVisual[tech.category];
              return (
                <motion.div
                  key={`core-${tech.name}`}
                  whileHover={{ y: -2, scale: 1.03 }}
                  className="liquid-glass-pill flex items-center gap-2.5 rounded-2xl px-3.5 py-2"
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-xl ring-1",
                      style.badgeClass
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="font-display text-xs font-bold text-ink sm:text-sm">
                      {tech.name}
                    </p>
                    <p className="font-mono text-[10px] text-ink-muted">
                      {tech.experience}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </LiquidGlassCard>

        {/* Dual-direction Velocity Marquee */}
        <div className="marquee-container relative mb-10 overflow-hidden rounded-3xl py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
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

        {/* Designer-Grade Interactive Tech Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((tech) => {
              const style = categoryVisual[tech.category];
              const Icon = getTechIcon(tech.name, tech.category);
              const mastery = getMasteryPercent(tech.experience, tech.highlight);

              return (
                <motion.div
                  key={tech.name}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25 }}
                  whileHover={{ y: -4 }}
                >
                  <LiquidGlassCard
                    tilt
                    glowColor={style.glow}
                    className="h-full p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "flex h-11 w-11 items-center justify-center rounded-2xl ring-1",
                            style.badgeClass
                          )}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-display text-base font-bold text-ink">
                            {tech.name}
                          </p>
                          <p className="font-mono text-[11px] text-ink-muted">
                            {tech.category}
                          </p>
                        </div>
                      </div>

                      <span className="rounded-full border border-slate-400/20 px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink-secondary dark:border-white/10">
                        {tech.experience}
                      </span>
                    </div>

                    {/* Mastery Bar */}
                    <div className="mt-5">
                      <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                        <span className="text-ink-muted">
                          {tech.highlight ? "Core Architecture" : "Production Ready"}
                        </span>
                        <span className="text-ink-secondary">{mastery}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-400/20 dark:bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${mastery}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.75,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={cn(
                            "h-full rounded-full bg-gradient-to-r",
                            style.barClass
                          )}
                        />
                      </div>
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
