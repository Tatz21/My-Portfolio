"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Atom,
  Blocks,
  Braces,
  Cloud,
  Database,
  Dices,
  Flame,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Megaphone,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Terminal,
  TrendingUp,
  Wind,
  Wrench,
} from "lucide-react";
import { portfolioData, type TechCategory, type TechItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { cn } from "@/lib/utils";

const categoryList: {
  id: "All" | TechCategory;
  short: string;
  icon: typeof Sparkles;
  accent: string;
  activeBg: string;
}[] = [
  {
    id: "All",
    short: "All Stack",
    icon: Sparkles,
    accent: "text-sky-500 dark:text-sky-300",
    activeBg: "from-sky-500/25 via-indigo-500/20 to-emerald-500/20 ring-sky-400/50",
  },
  {
    id: "Mobile App Development",
    short: "Mobile Apps",
    icon: Smartphone,
    accent: "text-emerald-500 dark:text-emerald-300",
    activeBg: "from-emerald-500/25 to-teal-500/20 ring-emerald-400/50",
  },
  {
    id: "Frontend Development",
    short: "Frontend",
    icon: Layers,
    accent: "text-sky-500 dark:text-sky-300",
    activeBg: "from-sky-500/25 to-cyan-500/20 ring-sky-400/50",
  },
  {
    id: "Backend Development",
    short: "Backend",
    icon: Server,
    accent: "text-indigo-500 dark:text-indigo-300",
    activeBg: "from-indigo-500/25 to-violet-500/20 ring-indigo-400/50",
  },
  {
    id: "Databases & Storage",
    short: "Databases",
    icon: Database,
    accent: "text-emerald-500 dark:text-emerald-300",
    activeBg: "from-emerald-500/25 to-sky-500/20 ring-emerald-400/50",
  },
  {
    id: "Cloud & Backend Services",
    short: "Cloud",
    icon: Cloud,
    accent: "text-sky-500 dark:text-sky-300",
    activeBg: "from-sky-500/25 to-indigo-500/20 ring-sky-400/50",
  },
  {
    id: "Dev Tools & VCS",
    short: "Dev Tools",
    icon: Wrench,
    accent: "text-indigo-500 dark:text-indigo-300",
    activeBg: "from-indigo-500/25 to-purple-500/20 ring-indigo-400/50",
  },
  {
    id: "E-commerce & CMS",
    short: "E-commerce",
    icon: ShoppingBag,
    accent: "text-amber-500 dark:text-amber-300",
    activeBg: "from-amber-500/25 to-orange-500/20 ring-amber-400/50",
  },
  {
    id: "SEO & Digital Marketing",
    short: "SEO & Growth",
    icon: TrendingUp,
    accent: "text-amber-500 dark:text-amber-300",
    activeBg: "from-amber-500/25 to-rose-500/20 ring-amber-400/50",
  },
];

const categoryColors: Record<
  TechCategory,
  { glow: "cyan" | "indigo" | "emerald" | "amber"; text: string }
> = {
  "Mobile App Development": {
    glow: "emerald",
    text: "text-emerald-600 dark:text-emerald-300",
  },
  "Frontend Development": {
    glow: "cyan",
    text: "text-sky-600 dark:text-sky-300",
  },
  "Backend Development": {
    glow: "indigo",
    text: "text-indigo-600 dark:text-indigo-300",
  },
  "Databases & Storage": {
    glow: "emerald",
    text: "text-emerald-600 dark:text-emerald-300",
  },
  "Cloud & Backend Services": {
    glow: "cyan",
    text: "text-sky-600 dark:text-sky-300",
  },
  "Dev Tools & VCS": {
    glow: "indigo",
    text: "text-indigo-600 dark:text-indigo-300",
  },
  "E-commerce & CMS": {
    glow: "amber",
    text: "text-amber-600 dark:text-amber-300",
  },
  "SEO & Digital Marketing": {
    glow: "amber",
    text: "text-amber-600 dark:text-amber-300",
  },
};

function getTechIcon(name: string, category: TechCategory) {
  const lower = name.toLowerCase();
  if (lower.includes("flutter") || lower.includes("dart") || lower.includes("android"))
    return Smartphone;
  if (lower.includes("react")) return Atom;
  if (lower.includes("next") || lower.includes("vue")) return Layers;
  if (lower.includes("script")) return Braces;
  if (lower.includes("tailwind") || lower.includes("css")) return Wind;
  if (lower.includes("html")) return Globe;
  if (lower.includes("firebase") || lower.includes("firestore")) return Flame;
  if (lower.includes("mongo") || lower.includes("mysql") || lower.includes("database"))
    return Database;
  if (lower.includes("storage") || lower.includes("cloudinary")) return HardDrive;
  if (lower.includes("auth")) return ShieldCheck;
  if (lower.includes("docker")) return Blocks;
  if (lower.includes("git")) return GitBranch;
  if (lower.includes("vs code") || lower.includes("npm") || lower.includes("postman"))
    return Terminal;
  if (lower.includes("shopify") || lower.includes("woo") || lower.includes("wordpress"))
    return ShoppingBag;
  if (lower.includes("seo") || lower.includes("search")) return Search;
  if (lower.includes("ads") || lower.includes("social")) return Megaphone;
  if (lower.includes("conversion") || lower.includes("vitals")) return TrendingUp;
  if (category === "Backend Development") return Server;
  if (category === "Cloud & Backend Services") return Cloud;
  if (category === "Dev Tools & VCS") return Wrench;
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

  const pickRandomTech = () => {
    const pool = filtered.length > 1 ? filtered : techStack;
    const next = pool[Math.floor(Math.random() * pool.length)];
    if (next) setFocusedTech(next);
  };

  return (
    <section id="tech-stack" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          title="Tools & technologies I build with."
          description="Pick a discipline pod below to explore my full-spectrum mobile, web, cloud, e-commerce, and growth stack."
        />

        {/* Dual-direction Velocity Marquee */}
        <div className="marquee-container relative mb-10 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee-left flex w-max gap-3">
            {[...rowA, ...rowA].map((tech, idx) => (
              <div
                key={`a-${tech.category}-${tech.name}-${idx}`}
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
                key={`b-${tech.category}-${tech.name}-${idx}`}
                className="liquid-glass-pill flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-ink sm:text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                {tech.name}
              </div>
            ))}
          </div>
        </div>

        {/* Interactive 3D Category Cartridge Deck */}
        <div className="mb-8 grid grid-cols-3 gap-2.5 sm:grid-cols-3 lg:grid-cols-9">
          {categoryList.map((cat) => {
            const active = selected === cat.id;
            const Icon = cat.icon;
            const count =
              cat.id === "All"
                ? techStack.length
                : techStack.filter((t) => t.category === cat.id).length;

            return (
              <motion.button
                key={cat.id}
                type="button"
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelected(cat.id)}
                className={cn(
                  "liquid-glass relative flex flex-col items-center justify-between gap-2 rounded-2xl p-3 text-center transition-all",
                  active && "ring-2"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="stack-pod-active"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className={cn(
                      "absolute inset-0 rounded-2xl bg-gradient-to-br ring-2",
                      cat.activeBg
                    )}
                  />
                )}

                <div className="relative z-10 flex w-full items-center justify-between">
                  <span
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-xl bg-white/40 dark:bg-white/10",
                      cat.accent
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-mono text-[10px] font-bold text-ink-muted tabular-nums">
                    {count}
                  </span>
                </div>

                <span className="relative z-10 w-full truncate font-display text-[11px] font-bold text-ink sm:text-xs">
                  {cat.short}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Active Tech Spotlight Bar with Surprise Shuffle */}
        <LiquidGlassCard glowColor="cyan" className="mb-8 p-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${focusedTech.category}-${focusedTech.name}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-wrap items-center gap-3"
              >
                <span className="font-mono text-xs text-sky-600 uppercase dark:text-sky-300">
                  Spotlight
                </span>
                <span className="font-display text-lg font-bold text-ink">
                  {focusedTech.name}
                </span>
                <span className="liquid-glass-pill rounded-full px-3 py-0.5 font-mono text-xs text-ink-secondary">
                  {focusedTech.category}
                </span>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-ink-muted tabular-nums">
                {filtered.length} tools
              </span>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05, rotate: 6 }}
                whileTap={{ scale: 0.94 }}
                onClick={pickRandomTech}
                className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold text-sky-600 dark:text-sky-300"
              >
                <Dices className="h-3.5 w-3.5" />
                Shuffle
              </motion.button>
            </div>
          </div>
        </LiquidGlassCard>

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
                  key={`${tech.category}-${tech.name}`}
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
                    <p className="mt-4 font-display text-sm font-bold text-ink sm:text-base">
                      {tech.name}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2 font-mono text-[10px] text-ink-muted">
                      <span className="truncate">{tech.category}</span>
                      <span className="shrink-0">{tech.experience}</span>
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
