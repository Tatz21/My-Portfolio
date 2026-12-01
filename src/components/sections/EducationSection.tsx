"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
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
            start: "top 75%",
            end: "bottom 80%",
            scrub: 0.6,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section id="education" ref={containerRef} className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic roots & engineering milestones."
          description="Strong computer science fundamentals paired with hands-on leadership, hackathons, and systems research."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Background static spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-1.5 w-px bg-slate-400/20 sm:left-2.5 dark:bg-white/10"
          />
          {/* Scroll-drawn glowing spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-1.5 w-0.5 origin-top rounded-full bg-gradient-to-b from-sky-500 via-indigo-500 to-emerald-400 sm:left-2.5"
          />

          <div className="space-y-12">
            {education.map((edu, idx) => {
              const yearWatermark = edu.period.split("—")[1]?.trim() ?? edu.period;

              return (
                <motion.article
                  key={edu.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative overflow-hidden border-l-2 border-sky-500/50 bg-white/35 p-6 backdrop-blur-md sm:p-8 dark:border-sky-400/50 dark:bg-white/[0.03]"
                >
                  {/* Watermark Year */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-4 right-4 font-display text-7xl font-bold tracking-tighter text-slate-900/[0.04] select-none sm:text-8xl dark:text-white/[0.04]"
                  >
                    {yearWatermark}
                  </span>

                  <div className="relative z-10 grid gap-6 lg:grid-cols-12">
                    {/* Left: Degree & Institution */}
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-2 font-mono text-xs text-sky-600 dark:text-sky-300">
                        <GraduationCap className="h-4 w-4" />
                        <span>{edu.period}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-ink sm:text-2xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-ink-secondary">
                        {edu.institution}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-ink-muted">
                        <MapPin className="h-3.5 w-3.5" />
                        {edu.location}
                      </p>

                      {edu.gpaOrHonors && (
                        <div className="mt-4 inline-flex items-center gap-2 border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          <Award className="h-3.5 w-3.5" />
                          {edu.gpaOrHonors}
                        </div>
                      )}
                    </div>

                    {/* Right: Numbered Highlights Ledger */}
                    <div className="divide-y divide-slate-400/15 border-t border-slate-400/15 pt-4 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:divide-white/10 dark:border-white/10">
                      {edu.highlights.map((item, hIdx) => (
                        <div
                          key={item}
                          className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                        >
                          <span className="font-mono text-xs text-sky-600 dark:text-sky-300">
                            0{hIdx + 1}
                          </span>
                          <p className="text-sm leading-relaxed text-ink-secondary">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
