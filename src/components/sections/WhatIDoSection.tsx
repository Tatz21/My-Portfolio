"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  Database,
  Globe,
  Layers,
  Megaphone,
  Monitor,
  Search,
  Server,
  Smartphone,
  Star,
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

function FullStackShowcase() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-sky-500/20 bg-gradient-to-br from-slate-950/90 via-slate-900/90 to-sky-950/60 p-5 text-white">
      <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-sky-300">
        <span>END-TO-END REQUEST PIPELINE</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          200 OK · 22ms
        </span>
      </div>

      {/* 3 Connected Architecture Nodes with Animated Packet */}
      <div className="relative grid grid-cols-3 items-center gap-3">
        <div className="liquid-glass-pill relative z-10 flex flex-col items-center gap-1.5 rounded-2xl p-3 text-center">
          <Globe className="h-5 w-5 text-sky-300" />
          <span className="font-display text-xs font-bold">Next.js UI</span>
          <span className="font-mono text-[10px] text-slate-400">Client</span>
        </div>

        <div className="liquid-glass-pill relative z-10 flex flex-col items-center gap-1.5 rounded-2xl p-3 text-center">
          <Server className="h-5 w-5 text-indigo-300" />
          <span className="font-display text-xs font-bold">Node / Express</span>
          <span className="font-mono text-[10px] text-slate-400">REST API</span>
        </div>

        <div className="liquid-glass-pill relative z-10 flex flex-col items-center gap-1.5 rounded-2xl p-3 text-center">
          <Database className="h-5 w-5 text-emerald-300" />
          <span className="font-display text-xs font-bold">Mongo / Firebase</span>
          <span className="font-mono text-[10px] text-slate-400">Storage</span>
        </div>

        {/* Animated Data Pulse Line */}
        <div className="pointer-events-none absolute inset-x-10 top-1/2 h-0.5 -translate-y-1/2 bg-white/10">
          <motion.div
            animate={{ left: ["0%", "92%", "0%"] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-1 h-2.5 w-6 rounded-full bg-sky-400 blur-[2px]"
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2 font-mono text-[11px] text-slate-300">
        <span>POST /api/orders → Auth Verified</span>
        <span className="text-emerald-400">Synced</span>
      </div>
    </div>
  );
}

function AppDevShowcase() {
  return (
    <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-slate-950/90 via-slate-900/90 to-emerald-950/60 p-5">
      {/* Back Phone Card */}
      <motion.div
        animate={{ x: [-28, -22, -28], rotate: [-6, -4, -6] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute h-40 w-28 rounded-3xl border border-white/15 bg-slate-800/80 p-2.5 shadow-xl backdrop-blur-md"
      >
        <div className="h-2 w-10 rounded-full bg-emerald-400/50" />
        <div className="mt-3 space-y-2">
          <div className="h-12 rounded-xl bg-emerald-500/20" />
          <div className="h-8 rounded-xl bg-white/10" />
        </div>
      </motion.div>

      {/* Front Flutter App Frame */}
      <motion.div
        animate={{ y: [0, -6, 0], x: [18, 22, 18] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 h-44 w-36 rounded-3xl border border-emerald-400/35 bg-slate-900/95 p-3 text-white shadow-2xl"
      >
        <div className="mx-auto mb-2.5 h-1.5 w-10 rounded-full bg-white/25" />
        <div className="rounded-xl bg-gradient-to-r from-emerald-500/30 to-sky-500/25 p-2">
          <p className="font-mono text-[9px] text-emerald-300">FLUTTER · DART</p>
          <p className="mt-0.5 font-display text-xs font-bold">Android &amp; iOS</p>
        </div>
        <div className="mt-2.5 space-y-1.5">
          <div className="flex items-center justify-between rounded-lg bg-white/5 px-2 py-1.5 font-mono text-[9px]">
            <span>Firebase Auth</span>
            <CheckCircle2 className="h-3 w-3 text-emerald-400" />
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white/5 px-2 py-1.5 font-mono text-[9px]">
            <span>REST Sync</span>
            <span className="text-sky-300">60fps</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function WebDevShowcase() {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-slate-950/90 via-slate-900/90 to-indigo-950/60 p-5 text-white">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-[11px] text-indigo-300">
          RESPONSIVE PREVIEW
        </span>
        <div className="flex gap-1 rounded-full bg-white/10 p-1">
          <button
            type="button"
            onClick={() => setViewport("desktop")}
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] transition-colors",
              viewport === "desktop"
                ? "bg-indigo-500 text-white"
                : "text-slate-300"
            )}
          >
            <Monitor className="h-3 w-3" />
            Desktop
          </button>
          <button
            type="button"
            onClick={() => setViewport("mobile")}
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] transition-colors",
              viewport === "mobile"
                ? "bg-indigo-500 text-white"
                : "text-slate-300"
            )}
          >
            <Smartphone className="h-3 w-3" />
            Mobile
          </button>
        </div>
      </div>

      <div className="flex h-36 items-center justify-center">
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 340, damping: 28 }}
          className={cn(
            "overflow-hidden rounded-xl border border-white/20 bg-slate-900 p-3",
            viewport === "desktop" ? "w-full" : "w-44"
          )}
        >
          <div className="mb-2 flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <motion.div
            layout
            className={cn(
              "grid gap-2",
              viewport === "desktop" ? "grid-cols-3" : "grid-cols-1"
            )}
          >
            <div className="h-10 rounded-lg bg-indigo-500/30 p-2 font-mono text-[9px] text-indigo-200">
              Next.js / Vue
            </div>
            <div className="h-10 rounded-lg bg-sky-500/25 p-2 font-mono text-[9px] text-sky-200">
              Shopify Store
            </div>
            <div className="hidden h-10 rounded-lg bg-emerald-500/25 p-2 font-mono text-[9px] text-emerald-200 sm:block">
              WordPress CMS
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function MarketingShowcase() {
  return (
    <div className="overflow-hidden rounded-2xl border border-amber-500/20 bg-gradient-to-br from-slate-950/90 via-slate-900/90 to-amber-950/40 p-5 text-white">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
        <span className="text-amber-300">CONVERSION &amp; ROAS GROWTH</span>
        <span className="inline-flex items-center gap-1 text-emerald-400">
          <TrendingUp className="h-3.5 w-3.5" /> +42% Conv.
        </span>
      </div>

      {/* Smooth SVG Area Growth Curve */}
      <div className="relative h-28 w-full">
        <svg viewBox="0 0 360 110" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="mktArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 95 C 60 88, 90 65, 140 68 C 190 71, 230 32, 290 36 C 325 38, 345 16, 360 12 L 360 110 L 0 110 Z"
            fill="url(#mktArea)"
          />
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            d="M0 95 C 60 88, 90 65, 140 68 C 190 71, 230 32, 290 36 C 325 38, 345 16, 360 12"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="360" cy="12" r="5" fill="#34d399" />
        </svg>
      </div>

      <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="rounded-xl bg-white/5 px-2.5 py-1.5">
          <span className="text-slate-400">ROAS</span>
          <p className="font-bold text-white">4.2x</p>
        </div>
        <div className="rounded-xl bg-white/5 px-2.5 py-1.5">
          <span className="text-slate-400">CHANNELS</span>
          <p className="font-bold text-white">Meta + Google</p>
        </div>
        <div className="rounded-xl bg-white/5 px-2.5 py-1.5">
          <span className="text-slate-400">TRACKING</span>
          <p className="font-bold text-emerald-300">GA4 + Pixel</p>
        </div>
      </div>
    </div>
  );
}

function SeoShowcase() {
  const rings = [
    { label: "Perf", value: "99", pct: 99, color: "#34d399" },
    { label: "SEO", value: "100", pct: 100, color: "#38bdf8" },
    { label: "LCP", value: "0.8s", pct: 94, color: "#818cf8" },
  ];

  return (
    <div className="space-y-3 overflow-hidden rounded-2xl border border-sky-500/20 bg-gradient-to-br from-slate-950/90 via-slate-900/90 to-sky-950/50 p-5 text-white">
      {/* Realistic SERP Rich Snippet Preview */}
      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span>https://yourbrand.com › products</span>
          <span className="inline-flex items-center gap-0.5 text-amber-300">
            <Star className="h-3 w-3 fill-amber-300" /> 4.9 Rich Schema
          </span>
        </div>
        <p className="mt-1 font-display text-sm font-bold text-sky-300">
          #1 Organic Ranking · Fast, Semantic &amp; Indexed
        </p>
        <p className="mt-0.5 text-[11px] text-slate-300">
          Clean Schema.org JSON-LD, optimized Core Web Vitals, and Search Console health.
        </p>
      </div>

      {/* Animated SVG Radial Vitals Rings */}
      <div className="grid grid-cols-3 gap-2.5">
        {rings.map((ring) => {
          const r = 18;
          const c = 2 * Math.PI * r;
          const offset = c - (ring.pct / 100) * c;
          return (
            <div
              key={ring.label}
              className="flex items-center gap-2.5 rounded-xl bg-white/5 p-2.5"
            >
              <svg className="h-11 w-11 shrink-0 -rotate-90" viewBox="0 0 44 44">
                <circle
                  cx="22"
                  cy="22"
                  r={r}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="3.5"
                />
                <motion.circle
                  cx="22"
                  cy="22"
                  r={r}
                  fill="none"
                  stroke={ring.color}
                  strokeWidth="3.5"
                  strokeDasharray={c}
                  initial={{ strokeDashoffset: c }}
                  animate={{ strokeDashoffset: offset }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  strokeLinecap="round"
                />
              </svg>
              <div>
                <p className="font-display text-sm font-bold text-white">
                  {ring.value}
                </p>
                <p className="font-mono text-[10px] text-slate-400">
                  {ring.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CapabilityVisual({ id }: { id: string }) {
  if (id === "fullstack") return <FullStackShowcase />;
  if (id === "app-dev") return <AppDevShowcase />;
  if (id === "web-dev") return <WebDevShowcase />;
  if (id === "digital-marketing") return <MarketingShowcase />;
  return <SeoShowcase />;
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
          title="Engineering, apps, and digital growth."
          description="Select any discipline to explore interactive architecture, mobile builds, responsive web, marketing funnels, and SEO."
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

          {/* Right: 3D Tilted Interactive Liquid Glass Showcase */}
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
