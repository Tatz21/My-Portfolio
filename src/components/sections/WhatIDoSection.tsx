"use client";

import { motion } from "motion/react";
import { Layers, Smartphone, Wand2, Zap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const iconMap = {
  fullstack: Layers,
  "motion-ui": Wand2,
  apps: Smartphone,
  "ai-cloud": Zap,
};

export function WhatIDoSection() {
  const { services } = portfolioData;

  return (
    <section id="what-i-do" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What I Do"
          title="Engineering craft meets kinetic design."
          description="I bridge systems architecture and fluid user experience — shipping products that feel effortless, fast, and unmistakably distinct."
        />

        <div className="grid gap-5 lg:grid-cols-12">
          {services.map((service, idx) => {
            const Icon =
              iconMap[service.id as keyof typeof iconMap] ?? Layers;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  service.span === "wide" ? "lg:col-span-7" : "lg:col-span-5"
                )}
              >
                <LiquidGlassCard
                  tilt
                  glowColor={service.accent}
                  className="h-full p-6 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="liquid-glass-pill flex h-12 w-12 items-center justify-center rounded-2xl text-sky-600 dark:text-sky-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-ink-muted">
                      0{idx + 1} · {service.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-ink sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {service.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-400/20 bg-slate-500/5 px-3 py-1 font-mono text-xs text-ink-secondary dark:border-white/10 dark:bg-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </LiquidGlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
