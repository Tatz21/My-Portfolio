"use client";

import { motion } from "motion/react";
import { Activity, Layers, Smartphone, Wand2, Zap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const iconMap = {
  fullstack: Layers,
  "motion-ui": Wand2,
  apps: Smartphone,
  "ai-cloud": Zap,
};

function CapabilityVisual({ id }: { id: string }) {
  if (id === "fullstack") {
    return (
      <div className="flex h-full flex-col justify-between rounded-2xl border border-sky-500/20 bg-slate-950/75 p-4 font-mono text-xs text-slate-300">
        <div className="flex items-center justify-between text-[11px] text-sky-300">
          <span>API · EDGE ROUTE</span>
          <span className="inline-flex items-center gap-1 text-emerald-400">
            <Activity className="h-3 w-3" /> 18ms
          </span>
        </div>
        <div className="my-4 space-y-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            <div className="h-2 flex-1 rounded-full bg-sky-400/25">
              <div className="h-2 w-4/5 rounded-full bg-sky-400" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-indigo-400" />
            <div className="h-2 flex-1 rounded-full bg-indigo-400/25">
              <div className="h-2 w-3/4 rounded-full bg-indigo-400" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <div className="h-2 flex-1 rounded-full bg-emerald-400/25">
              <div className="h-2 w-11/12 rounded-full bg-emerald-400" />
            </div>
          </div>
        </div>
        <div className="text-[11px] text-slate-400">
          Postgres + Drizzle · Type-Safe RPC
        </div>
      </div>
    );
  }

  if (id === "motion-ui") {
    return (
      <div className="relative flex h-full min-h-[150px] flex-col justify-between overflow-hidden rounded-2xl border border-indigo-500/25 bg-gradient-to-br from-indigo-950/80 via-slate-950/80 to-sky-950/70 p-4">
        <div className="flex items-center justify-between font-mono text-[11px] text-indigo-300">
          <span>SPRING PHYSICS</span>
          <span>60 FPS</span>
        </div>
        <div className="relative my-3 flex items-center justify-center">
          <motion.div
            animate={{ x: [-36, 36, -36], rotate: [0, 180, 360] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="h-11 w-11 rounded-2xl border border-white/30 bg-gradient-to-tr from-sky-400/60 to-indigo-400/60 shadow-lg shadow-indigo-500/30 backdrop-blur-md"
          />
        </div>
        <p className="font-mono text-[11px] text-slate-300">
          cubic-bezier(0.22, 1, 0.36, 1)
        </p>
      </div>
    );
  }

  if (id === "apps") {
    return (
      <div className="flex h-full items-center justify-center rounded-2xl border border-emerald-500/20 bg-slate-950/70 p-4">
        <div className="w-36 rounded-3xl border border-white/20 bg-slate-900 p-2.5 shadow-xl">
          <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-white/20" />
          <div className="space-y-1.5">
            <div className="h-7 rounded-xl bg-emerald-400/25 p-1.5">
              <div className="h-2 w-12 rounded-full bg-emerald-300" />
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-8 rounded-lg bg-white/10" />
              <div className="h-8 rounded-lg bg-sky-400/20" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-amber-500/20 bg-slate-950/80 p-4 font-mono text-[11px] text-slate-300">
      <div className="flex items-center justify-between text-amber-300">
        <span>AI STREAM · EDGE</span>
        <span>99.98%</span>
      </div>
      <div className="my-3 space-y-2">
        <motion.div
          animate={{ width: ["35%", "90%", "65%"] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          className="h-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400"
        />
        <motion.div
          animate={{ width: ["75%", "45%", "85%"] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-2 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400"
        />
      </div>
      <span className="text-slate-400">Vector RAG · Streaming UI</span>
    </div>
  );
}

export function WhatIDoSection() {
  const { services } = portfolioData;

  return (
    <section id="what-i-do" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What I Do"
          title="Engineering craft meets kinetic design."
          description="Four core disciplines — each built with its own architecture, tooling, and live interaction language."
        />

        <div className="space-y-6">
          {services.map((service, idx) => {
            const Icon =
              iconMap[service.id as keyof typeof iconMap] ?? Layers;
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "liquid-glass grid items-stretch gap-6 p-6 sm:p-8 lg:grid-cols-12",
                  isEven
                    ? "rounded-tl-[38px] rounded-tr-2xl rounded-br-[38px] rounded-bl-2xl"
                    : "rounded-tl-2xl rounded-tr-[38px] rounded-br-2xl rounded-bl-[38px]"
                )}
              >
                <div
                  className={cn(
                    "flex flex-col justify-between lg:col-span-7",
                    !isEven && "lg:order-2"
                  )}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="liquid-glass-pill flex h-10 w-10 items-center justify-center rounded-xl text-sky-600 dark:text-sky-300">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs text-ink-muted">
                        0{idx + 1} · {service.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold text-ink sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-400/20 bg-slate-500/5 px-3 py-1 font-mono text-xs text-ink-secondary dark:border-white/10 dark:bg-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={cn(
                    "lg:col-span-5",
                    !isEven && "lg:order-1"
                  )}
                >
                  <CapabilityVisual id={service.id} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
