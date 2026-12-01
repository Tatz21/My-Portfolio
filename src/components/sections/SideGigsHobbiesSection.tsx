"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Camera, Code2, Coffee, Rocket } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconByKind = {
  "Side Gig": Rocket,
  Experiment: Code2,
  Hobby: Camera,
};

export function SideGigsHobbiesSection() {
  const { sideGigsAndHobbies } = portfolioData;

  return (
    <section id="side-gigs" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Side Gigs & Hobbies"
          title="Beyond the main sprint."
          description="Weekend micro-SaaS experiments, creative shader sketches, and the offline rituals that keep my curiosity sharp."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sideGigsAndHobbies.map((item, idx) => {
            const Icon =
              item.id === "hobby-2"
                ? Coffee
                : iconByKind[item.kind] ?? Rocket;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24, rotate: idx % 2 === 0 ? -1 : 1 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                whileHover={{ y: -6 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <LiquidGlassCard
                  tilt
                  glowColor={item.accent}
                  className="flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="liquid-glass-pill flex h-11 w-11 items-center justify-center rounded-2xl text-sky-600 dark:text-sky-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-slate-400/20 px-2.5 py-1 font-mono text-[11px] text-ink-muted dark:border-white/10">
                        {item.kind}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-400/15 pt-4 font-mono text-xs">
                    <span className="text-sky-600 dark:text-sky-300">
                      {item.metricOrTag}
                    </span>
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink"
                      >
                        Explore
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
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
