"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function EducationSection() {
  const { education } = portfolioData;
  const containerRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion || !spineRef.current) return;

      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section id="education" ref={containerRef} className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic roots & engineering milestones."
          description="Strong computer science fundamentals paired with hands-on leadership, hackathons, and systems research."
        />

        <div className="relative pl-8 sm:pl-12">
          {/* Background static spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-slate-400/20 sm:left-4 dark:bg-white/10"
          />
          {/* Scroll-drawn glowing spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-0.5 origin-top rounded-full bg-gradient-to-b from-sky-500 via-indigo-500 to-emerald-400 sm:left-4"
          />

          <div className="space-y-8">
            {education.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Node dot */}
                <span className="absolute top-7 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full bg-sky-500 ring-4 ring-canvas sm:-left-[39px] dark:bg-sky-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>

                <LiquidGlassCard glowColor="indigo" className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 font-mono text-xs text-sky-600 dark:text-sky-300">
                        <GraduationCap className="h-4 w-4" />
                        <span>{edu.period}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-ink sm:text-2xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 flex flex-wrap items-center gap-2 text-sm font-medium text-ink-secondary">
                        <span>{edu.institution}</span>
                        <span className="text-ink-muted">·</span>
                        <span className="inline-flex items-center gap-1 text-ink-muted">
                          <MapPin className="h-3.5 w-3.5" />
                          {edu.location}
                        </span>
                      </p>
                    </div>

                    {edu.gpaOrHonors && (
                      <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        <Award className="h-3.5 w-3.5" />
                        {edu.gpaOrHonors}
                      </span>
                    )}
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-slate-400/15 pt-4 text-sm text-ink-secondary">
                    {edu.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </LiquidGlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
