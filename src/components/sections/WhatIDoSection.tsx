"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  Globe,
  Layers,
  Megaphone,
  Search,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { cn } from "@/lib/utils";

const iconMap = {
  fullstack: Layers,
  "app-dev": Smartphone,
  "web-dev": Globe,
  "digital-marketing": Megaphone,
  seo: Search,
};

function CapabilityVisual({ id }: { id: string }) {
  if (id === "fullstack") {
    return (
      <div className="flex h-48 flex-col justify-between rounded-2xl border border-sky-500/25 bg-slate-950/80 p-5 font-mono text-xs text-slate-300 shadow-inner">
        <div className="flex items-center justify-between text-[11px] text-sky-300">
          <span>API · EDGE ROUTE</span>
          <span className="inline-flex items-center gap-1 text-emerald-400">
            <Activity className="h-3 w-3" /> 18ms
          </span>
        </div>
        <div className="space-y-2.5">
          {[
            { w: "w-4/5", color: "bg-sky-400" },
            { w: "w-3/4", color: "bg-indigo-400" },
            { w: "w-11/12", color: "bg-emerald-400" },
          ].map((bar, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className={cn("h-2 w-2 rounded-full", bar.color)} />
              <div className="h-1.5 flex-1 rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.7, delay: i * 0.12 }}
                  className={cn("h-1.5 rounded-full", bar.w, bar.color)}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="text-[11px] text-slate-400">
          Postgres + Node.js · Type-Safe APIs
        </div>
      </div>
    );
  }

  if (id === "app-dev") {
    return (
      <div className="flex h-48 items-center justify-center rounded-2xl border border-emerald-500/25 bg-slate-950/80 p-5">
        <motion.div
          animate={{ y: [0, -6, 0], rotateY: [-6, 6, -6] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-36 rounded-3xl border border-white/25 bg-slate-900 p-3 shadow-2xl"
        >
          <div className="mx-auto mb-2.5 h-1.5 w-10 rounded-full bg-white/20" />
          <div className="space-y-2">
            <div className="h-7 rounded-xl bg-emerald-400/25 p-1.5">
              <div className="h-2 w-12 rounded-full bg-emerald-300" />
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-8 rounded-lg bg-white/10" />
              <div className="h-8 rounded-lg bg-sky-400/25" />
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (id === "web-dev") {
    return (
      <div className="relative flex h-48 flex-col justify-between overflow-hidden rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-950/85 via-slate-950/85 to-sky-950/80 p-5">
        <div className="flex items-center justify-between font-mono text-[11px] text-indigo-300">
          <span>3D WEB INTERFACE</span>
          <span>60 FPS</span>
        </div>
        <div className="relative flex items-center justify-center">
          <motion.div
            animate={{
              x: [-52, 52, -52],
              rotateX: [0, 180, 360],
              rotateY: [0, 180, 360],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="h-14 w-14 rounded-2xl border border-white/35 bg-gradient-to-tr from-sky-400/70 to-indigo-400/70 shadow-xl shadow-sky-500/30 backdrop-blur-md"
          />
        </div>
        <p className="font-mono text-[11px] text-slate-300">
          React 19 · GSAP · Three.js
        </p>
      </div>
    );
  }

  if (id === "digital-marketing") {
    return (
      <div className="flex h-48 flex-col justify-between rounded-2xl border border-amber-500/25 bg-slate-950/85 p-5 font-mono text-[11px] text-slate-300">
        <div className="flex items-center justify-between text-amber-300">
          <span>CAMPAIGN FUNNEL · ROI</span>
          <span className="inline-flex items-center gap-1 text-emerald-400">
            <TrendingUp className="h-3.5 w-3.5" /> +38%
          </span>
        </div>
        <div className="space-y-2.5">
          <motion.div
            animate={{ width: ["45%", "92%", "70%"] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400"
          />
          <motion.div
            animate={{ width: ["70%", "50%", "88%"] }}
            transition={{ duration: 4.0, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400"
          />
        </div>
        <span className="text-slate-400">
          Conversion CRO · Social &amp; Paid Growth
        </span>
      </div>
    );
  }

  return (
    <div className="flex h-48 flex-col justify-between rounded-2xl border border-sky-500/25 bg-slate-950/85 p-5 font-mono text-[11px] text-slate-300">
      <div className="flex items-center justify-between text-sky-300">
        <span>SEARCH VISIBILITY · VITALS</span>
        <span className="text-emerald-400">99 / 100</span>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { label: "LCP", val: "0.8s" },
          { label: "CLS", val: "0.00" },
          { label: "INDEX", val: "100%" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-center"
          >
            <p className="text-sm font-bold text-white">{item.val}</p>
            <p className="mt-0.5 text-[10px] text-slate-400">{item.label}</p>
          </div>
        ))}
      </div>
      <span className="text-slate-400">
        Technical SEO · Schema.org · Organic Scale
      </span>
    </div>
  );
}

export function WhatIDoSection() {
  const { services } = portfolioData;
  const [activeId, setActiveId] = useState(services[0].id);
  const activeService =
    services.find((s) => s.id === activeId) ?? services[0];

  return (
    <section id="what-i-do" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          title="Engineering, design, and digital growth."
          description="Select any discipline to explore how I build full-stack products, mobile apps, kinetic websites, marketing funnels, and SEO."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Animated Liquid Glass Selector Boxes */}
          <div className="space-y-3 lg:col-span-5">
            {services.map((service) => {
              const Icon =
                iconMap[service.id as keyof typeof iconMap] ?? Layers;
              const isSelected = service.id === activeService.id;

              return (
                <motion.button
                  key={service.id}
                  type="button"
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActiveId(service.id)}
                  className={cn(
                    "liquid-glass flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-all",
                    isSelected &&
                      "ring-2 ring-sky-500/50 dark:ring-sky-400/50"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors",
                      isSelected
                        ? "bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/25"
                        : "liquid-glass-pill text-sky-600 dark:text-sky-300"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-base font-bold text-ink">
                      {service.title}
                    </p>
                    <p className="font-mono text-[11px] text-ink-muted">
                      {service.subtitle}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right: 3D Tilted Liquid Glass Stage */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <LiquidGlassCard
                  tilt
                  glowColor={activeService.accent}
                  className="p-6 sm:p-8"
                >
                  <CapabilityVisual id={activeService.id} />

                  <div className="mt-6">
                    <p className="font-mono text-xs text-sky-600 dark:text-sky-300">
                      {activeService.subtitle}
                    </p>
                    <h2 className="mt-1.5 font-display text-2xl font-bold text-ink sm:text-3xl">
                      {activeService.title}
                    </h2>
                    <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
                      {activeService.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-5">
                    {activeService.tags.map((tag) => (
                      <span
                        key={tag}
                        className="liquid-glass-pill rounded-full px-3.5 py-1 font-mono text-xs text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </LiquidGlassCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
