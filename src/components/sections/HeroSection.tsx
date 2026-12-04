"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Code2, MapPin, TrendingUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Hero3DDeveloper } from "@/components/ui/Hero3DDeveloper";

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
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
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
      className="relative flex min-h-[82vh] items-center pt-10 pb-14 sm:pt-16"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Full-Stack Developer & Digital Marketer Identity */}
          <div className="lg:col-span-6">
            <div className="hero-stagger mb-6 flex flex-wrap items-center gap-3">
              <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-ink">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {profile.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-sky-500" />
                {profile.location}
              </span>
            </div>

            <h1 className="hero-stagger font-display text-5xl font-extrabold tracking-[-0.035em] text-ink sm:text-7xl lg:text-[5rem] lg:leading-[1.0]">
              Hi, I&apos;m{" "}
              <span className="text-sky-600 dark:text-sky-300">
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
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-xl font-semibold text-ink-secondary sm:text-2xl"
                >
                  {profile.roles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="hero-stagger mt-5 max-w-[58ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
              {profile.bio}
            </p>

            {/* Quick Proof Pills */}
            <div className="hero-stagger mt-6 flex flex-wrap gap-2.5">
              <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-ink-secondary">
                <Code2 className="h-3.5 w-3.5 text-sky-500 dark:text-sky-300" />
                React · Next.js · Flutter · Node.js
              </span>
              <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-ink-secondary">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-300" />
                Technical SEO · Meta &amp; Google Ads
              </span>
            </div>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                View My Work
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                Hire / Contact Me
              </Link>
            </div>
          </div>

          {/* Right: Real-Time 3D Animated Developer Avatar with Gestures */}
          <div className="hero-stagger relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-sky-500/25 via-indigo-500/20 to-emerald-400/20 blur-3xl"
            />

            {/* Floating Pill 1 */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: [0, -6, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.25 },
                y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="liquid-glass-pill absolute -top-2 left-2 z-20 hidden rounded-2xl px-3.5 py-2 sm:block"
            >
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-ink">
                <Code2 className="h-3.5 w-3.5 text-sky-500 dark:text-sky-300" />
                <span>Full-Stack &amp; Flutter</span>
              </div>
            </motion.div>

            {/* Floating Pill 2 */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: [0, 6, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.35 },
                y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
              }}
              className="liquid-glass-pill absolute top-8 right-0 z-20 hidden rounded-2xl px-3.5 py-2 sm:block"
            >
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-ink">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-300" />
                <span>SEO &amp; Growth</span>
              </div>
            </motion.div>

            <div className="relative z-10">
              <Hero3DDeveloper />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
