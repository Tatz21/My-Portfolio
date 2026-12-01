"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Layers,
  MapPin,
  Palette,
  Sparkles,
  Terminal,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { Hero3DCharacter } from "@/components/ui/Hero3DCharacter";

gsap.registerPlugin(useGSAP);

export function HeroSection() {
  const { profile } = portfolioData;
  const containerRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [profile.roles.length]);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      gsap.from(".hero-stagger", {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="who-i-am"
      ref={containerRef}
      className="relative flex min-h-[88vh] items-center pt-12 pb-16 sm:pt-16"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Identity & Narrative */}
          <div className="lg:col-span-6">
            <div className="hero-stagger mb-6 flex flex-wrap items-center gap-3">
              <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-ink">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {profile.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-sky-500" />
                {profile.location}
              </span>
            </div>

            <div className="hero-stagger mb-3 flex items-center gap-2 font-mono text-sm text-sky-600 dark:text-sky-300">
              <Terminal className="h-4 w-4" />
              <span>WHO I AM · {profile.handle}</span>
            </div>

            <h1 className="hero-stagger font-display text-4xl font-bold tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-400 bg-clip-text text-transparent dark:from-sky-300 dark:via-indigo-300 dark:to-emerald-300">
                {profile.name}
              </span>
              .
            </h1>

            {/* Morphing Role Ticker */}
            <div className="hero-stagger mt-4 flex h-10 items-center overflow-hidden sm:h-12">
              <AnimatePresence mode="wait">
                <motion.p
                  key={profile.roles[roleIndex]}
                  initial={{ y: 22, opacity: 0, filter: "blur(6px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -22, opacity: 0, filter: "blur(6px)" }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-xl font-semibold text-ink-secondary sm:text-2xl"
                >
                  {profile.roles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {profile.bio}
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                Explore Case Studies
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4 text-sky-500 dark:text-sky-300" />
                Let&apos;s Collaborate
              </Link>
            </div>
          </div>

          {/* Right: Interactive 3D Character + Floating Designer Boxes */}
          <div className="hero-stagger relative lg:col-span-6">
            {/* Ambient studio halo behind 3D character */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-sky-500/20 via-indigo-500/15 to-emerald-400/20 blur-3xl"
            />

            {/* Floating Designer Box 1: Design Tokens */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: [0, -6, 0] }}
              transition={{
                opacity: { duration: 0.6, delay: 0.25 },
                y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="liquid-glass-pill absolute top-2 left-0 z-20 hidden rounded-2xl px-3.5 py-2.5 sm:block"
            >
              <div className="flex items-center gap-2 text-[11px] font-medium text-ink">
                <Palette className="h-3.5 w-3.5 text-sky-500 dark:text-sky-300" />
                <span className="font-mono">Tokens · Glass</span>
              </div>
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-full bg-sky-400 ring-1 ring-white/40" />
                <span className="h-3.5 w-3.5 rounded-full bg-indigo-500 ring-1 ring-white/40" />
                <span className="h-3.5 w-3.5 rounded-full bg-emerald-400 ring-1 ring-white/40" />
                <span className="ml-1 font-mono text-[10px] text-ink-muted">
                  60fps
                </span>
              </div>
            </motion.div>

            {/* Floating Designer Box 2: Interactive Spec */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: [0, 6, 0] }}
              transition={{
                opacity: { duration: 0.6, delay: 0.35 },
                y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
              }}
              className="liquid-glass-pill absolute top-6 right-0 z-20 hidden rounded-2xl px-3.5 py-2.5 sm:block"
            >
              <div className="flex items-center gap-2 font-mono text-[11px] text-ink">
                <Layers className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-300" />
                <span>3D · Interactive</span>
              </div>
              <p className="mt-1 font-mono text-[10px] text-ink-muted">
                Move cursor or click avatar
              </p>
            </motion.div>

            {/* 3D Character Stage */}
            <div className="relative z-10">
              <Hero3DCharacter />
            </div>

            {/* Bottom Designer Spec Box */}
            <LiquidGlassCard
              tilt
              glowColor="cyan"
              className="relative z-20 -mt-4 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
                  </div>
                  <span className="font-mono text-xs text-ink-muted">
                    studio.spec.ts
                  </span>
                </div>
                <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-700 dark:text-sky-300">
                  Designer × Engineer
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-3 gap-3 border-t border-slate-400/15 pt-3.5">
                <div>
                  <p className="font-display text-xl font-bold text-ink sm:text-2xl">
                    4+
                  </p>
                  <p className="text-[11px] text-ink-muted">Years Crafting</p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-ink sm:text-2xl">
                    15+
                  </p>
                  <p className="text-[11px] text-ink-muted">Shipped Apps</p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-ink sm:text-2xl">
                    99
                  </p>
                  <p className="text-[11px] text-ink-muted">Lighthouse Avg</p>
                </div>
              </div>
            </LiquidGlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
