"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Camera, Code2, Coffee, Rocket, Ticket } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SideGigsHobbiesSection() {
  const { sideGigsAndHobbies } = portfolioData;

  const [gig1, gig2, hobby1, hobby2] = sideGigsAndHobbies;

  return (
    <section id="side-gigs" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Side Gigs & Hobbies"
          title="Beyond the main sprint."
          description="Weekend micro-SaaS experiments, creative shader sketches, and the offline rituals that keep my curiosity sharp."
        />

        <div className="grid items-stretch gap-6 md:grid-cols-2">
          {/* 1. Folder Tab Artifact — Weekend Micro-SaaS */}
          {gig1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="flex flex-col"
            >
              <div className="ml-4 inline-flex w-fit items-center gap-2 rounded-t-2xl border border-b-0 border-sky-500/30 bg-sky-500/15 px-4 py-1.5 font-mono text-xs font-semibold text-sky-700 dark:text-sky-300">
                <Rocket className="h-3.5 w-3.5" />
                {gig1.kind} · {gig1.metricOrTag}
              </div>
              <div className="liquid-glass flex flex-1 flex-col justify-between rounded-3xl rounded-tl-none p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    {gig1.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {gig1.description}
                  </p>
                </div>
                {gig1.link && (
                  <div className="mt-6 flex justify-end">
                    <a
                      href={gig1.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-600 hover:underline dark:text-sky-300"
                    >
                      Browse Repos
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* 2. Dashed Studio Ticket Stub — Freelance Motion Consulting */}
          {gig2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between rounded-2xl border-2 border-dashed border-indigo-500/40 bg-indigo-500/[0.06] p-6 backdrop-blur-md sm:p-7 dark:border-indigo-400/35"
            >
              <div>
                <div className="flex items-center justify-between border-b border-dashed border-indigo-500/30 pb-3 font-mono text-xs text-indigo-600 dark:text-indigo-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Ticket className="h-4 w-4" />
                    STUDIO PASS · {gig2.kind.toUpperCase()}
                  </span>
                  <span className="rounded-md bg-indigo-500/15 px-2 py-0.5 font-bold">
                    {gig2.metricOrTag}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-ink">
                  {gig2.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {gig2.description}
                </p>
              </div>
              <p className="mt-6 font-mono text-[11px] text-ink-muted">
                ADMIT ONE · GSAP / MOTION / CONVERSION POLISH
              </p>
            </motion.div>
          )}

          {/* 3. Dark GLSL Shader Terminal — Creative Coding */}
          {hobby1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.14 }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/30 bg-slate-950/90 p-6 font-mono text-slate-200 shadow-xl sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-emerald-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Code2 className="h-4 w-4" />
                    frag_sketch.glsl
                  </span>
                  <span>{hobby1.metricOrTag}</span>
                </div>
                <div className="mt-4 h-2 w-full rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-indigo-400" />
                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {hobby1.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-slate-300">
                  {hobby1.description}
                </p>
              </div>
              <p className="mt-5 text-[11px] text-emerald-300/80">
                &gt; gl_FragColor = vec4(iridescent(uv, uTime), 1.0);
              </p>
            </motion.div>
          )}

          {/* 4. Tilted Polaroid Frame — Street Photography & Espresso */}
          {hobby2 && (
            <motion.div
              initial={{ opacity: 0, y: 20, rotate: -1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
              whileHover={{ rotate: 0, y: -4 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.35 }}
              className="rounded-sm border border-slate-300/70 bg-white/85 p-4 pb-6 shadow-xl backdrop-blur-md dark:border-white/15 dark:bg-slate-900/80"
            >
              <div className="relative flex h-32 items-center justify-between overflow-hidden bg-gradient-to-br from-amber-500/25 via-rose-500/20 to-sky-500/25 p-5">
                <Camera className="h-10 w-10 text-amber-600 dark:text-amber-300" />
                <Coffee className="h-10 w-10 text-amber-700 dark:text-amber-200" />
                <span className="absolute right-3 bottom-2 font-mono text-[10px] tracking-widest text-ink-muted uppercase">
                  {hobby2.metricOrTag}
                </span>
              </div>
              <div className="mt-4 px-1">
                <h3 className="font-display text-xl font-bold text-ink">
                  {hobby2.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {hobby2.description}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
