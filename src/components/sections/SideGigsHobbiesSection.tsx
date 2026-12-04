"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Aperture,
  ArrowUpRight,
  BookOpen,
  Camera,
  Disc3,
  Film,
  Music,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";

interface SpotifyState {
  configured: boolean;
  isPlaying: boolean;
  title: string;
  artist: string;
  album: string;
  albumArt?: string;
  songUrl: string;
}

const waveformHeights = [32, 68, 48, 88, 60, 95, 44, 76, 54, 84, 38, 70, 50, 90, 62, 40];

export function SideGigsHobbiesSection() {
  const { sideGigsAndHobbies } = portfolioData;
  const [timeliners, lumina, spotifyItem, streetPhoto, reading] =
    sideGigsAndHobbies;

  const [readingTab, setReadingTab] = useState<"Fiction" | "Business">("Fiction");
  const [spotify, setSpotify] = useState<SpotifyState>({
    configured: false,
    isPlaying: false,
    title: "Loading Spotify...",
    artist: "Debdip's Rotation",
    album: "",
    songUrl: "https://open.spotify.com",
  });

  useEffect(() => {
    let active = true;
    fetch("/api/spotify")
      .then((res) => res.json())
      .then((data: SpotifyState) => {
        if (active) setSpotify(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="side-gigs" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          title="Side Gigs & Hobbies"
          description="Creative studios I run alongside software engineering, plus the music, photography, and books that keep me inspired."
        />

        {/* Group 1: Side Gigs */}
        <div className="mb-12">
          <h2 className="mb-5 font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-300">
            Side Gigs · Creative Studios
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {/* 1. Thetimeliners Kolkata — Organic Glass Audio/Video Waveform */}
            {timeliners && (
              <LiquidGlassCard tilt glowColor="cyan" className="h-full p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-xs font-semibold text-sky-600 dark:text-sky-300">
                    <Film className="h-3.5 w-3.5" />
                    {timeliners.metricOrTag}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                    24fps · 4K Grade
                  </span>
                </div>

                {/* Modern Glass Waveform Visualizer */}
                <div className="relative mt-6 flex h-20 items-end justify-between gap-1.5 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-sky-500/10 via-indigo-500/10 to-transparent px-4 py-3">
                  {waveformHeights.map((h, i) => (
                    <motion.span
                      key={i}
                      animate={{
                        height: [`${Math.max(22, h * 0.45)}%`, `${h}%`, `${Math.max(25, h * 0.5)}%`],
                      }}
                      transition={{
                        duration: 1.4 + (i % 5) * 0.25,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.06,
                      }}
                      className="w-full rounded-full bg-gradient-to-t from-sky-500/75 to-indigo-400/90 dark:from-sky-400/70 dark:to-indigo-300"
                    />
                  ))}
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-ink">
                  {timeliners.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {timeliners.description}
                </p>
              </LiquidGlassCard>
            )}

            {/* 2. Lumina Studio — Depth-of-Field Bokeh Focus Stage */}
            {lumina && (
              <LiquidGlassCard tilt glowColor="indigo" className="h-full p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                    <Aperture className="h-3.5 w-3.5" />
                    {lumina.metricOrTag}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                    f/1.4 · Full Frame
                  </span>
                </div>

                {/* Modern Bokeh Focus-Pull Glass Stage */}
                <div className="relative mt-6 flex h-20 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-indigo-500/15 via-purple-500/10 to-sky-500/10">
                  <motion.div
                    animate={{ x: [-18, 18, -18], scale: [1, 1.18, 1] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-8 h-14 w-14 rounded-full bg-indigo-400/35 blur-xl"
                  />
                  <motion.div
                    animate={{ x: [18, -18, 18], scale: [1.15, 0.95, 1.15] }}
                    transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute right-8 h-16 w-16 rounded-full bg-amber-300/30 blur-xl"
                  />
                  <motion.div
                    whileHover={{ scale: 1.12, rotate: 45 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="liquid-glass-pill relative z-10 flex h-11 w-11 items-center justify-center rounded-full text-indigo-500 dark:text-indigo-300"
                  >
                    <Aperture className="h-5 w-5" />
                  </motion.div>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-ink">
                  {lumina.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {lumina.description}
                </p>
              </LiquidGlassCard>
            )}
          </div>
        </div>

        {/* Group 2: Hobbies */}
        <div>
          <h2 className="mb-5 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-300">
            Hobbies · Offline &amp; Personal
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {/* 3. Bumping Spotify — Ambient Liquid Glass Player */}
            {spotifyItem && (
              <LiquidGlassCard
                tilt
                glowColor="emerald"
                className="flex h-full flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                      <Music className="h-3.5 w-3.5" />
                      {spotify.isPlaying ? "Live Now" : "Spotify"}
                    </span>
                    <div className="flex h-4 items-end gap-0.5">
                      {[0.6, 1, 0.45, 0.85].map((h, i) => (
                        <motion.span
                          key={i}
                          animate={{ scaleY: [0.3, h, 0.3] }}
                          transition={{
                            duration: 0.75 + i * 0.14,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="h-4 w-1 origin-bottom rounded-full bg-emerald-500 dark:bg-emerald-400"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="relative mt-5 flex items-center gap-3.5 overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-transparent p-3.5">
                    {spotify.albumArt ? (
                      <img
                        src={spotify.albumArt}
                        alt={spotify.title}
                        className="h-12 w-12 shrink-0 rounded-xl object-cover shadow-md"
                      />
                    ) : (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 8,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-300"
                      >
                        <Disc3 className="h-6 w-6" />
                      </motion.div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold text-ink">
                        {spotify.title}
                      </p>
                      <p className="truncate font-mono text-[11px] text-ink-secondary">
                        {spotify.artist}
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-ink">
                    {spotifyItem.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-secondary">
                    {spotifyItem.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3">
                  <span className="font-mono text-[10px] text-ink-muted">
                    {spotify.configured
                      ? "Live Spotify Sync"
                      : "SPOTIFY_* env ready"}
                  </span>
                  <a
                    href={spotify.songUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-300"
                  >
                    Open
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </LiquidGlassCard>
            )}

            {/* 4. Street Photography — Fanning Photo Stack */}
            {streetPhoto && (
              <LiquidGlassCard tilt glowColor="amber" className="h-full p-6">
                <div className="group/stack relative flex h-28 items-center justify-center">
                  <motion.div
                    whileHover={{ rotate: -8, x: -12 }}
                    className="liquid-glass-pill absolute h-24 w-36 -rotate-6 rounded-2xl bg-gradient-to-br from-amber-500/20 to-rose-500/15"
                  />
                  <motion.div
                    whileHover={{ rotate: 8, x: 12 }}
                    className="liquid-glass-pill absolute h-24 w-36 rotate-6 rounded-2xl bg-gradient-to-br from-sky-500/20 to-indigo-500/15"
                  />
                  <motion.div
                    whileHover={{ y: -4, scale: 1.04 }}
                    transition={{ type: "spring", stiffness: 320, damping: 22 }}
                    className="liquid-glass-pill relative z-10 flex h-24 w-36 flex-col items-center justify-center gap-1.5 rounded-2xl"
                  >
                    <Camera className="h-6 w-6 text-amber-600 dark:text-amber-300" />
                    <span className="font-mono text-[10px] text-ink-muted">
                      {streetPhoto.metricOrTag}
                    </span>
                  </motion.div>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-ink">
                  {streetPhoto.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {streetPhoto.description}
                </p>
              </LiquidGlassCard>
            )}

            {/* 5. Reading Fiction & Business — Interactive Chapter Toggle */}
            {reading && (
              <LiquidGlassCard
                tilt
                glowColor="cyan"
                className="flex h-full flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-semibold text-sky-600 dark:text-sky-300">
                      <BookOpen className="h-3.5 w-3.5" />
                      Reading
                    </span>

                    <div className="flex gap-1">
                      {(["Fiction", "Business"] as const).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setReadingTab(tab)}
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                            readingTab === tab
                              ? "bg-sky-500/20 text-sky-600 dark:text-sky-300"
                              : "text-ink-muted hover:text-ink"
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl border border-white/15 bg-gradient-to-br from-sky-500/10 to-indigo-500/10 p-4">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={readingTab}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="font-mono text-[10px] text-sky-600 uppercase dark:text-sky-300">
                          {readingTab} Shelf
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                          {readingTab === "Fiction"
                            ? "Immersive sci-fi, thrillers, and character-driven storytelling."
                            : "Founder playbooks, product strategy, and creative systems."}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-ink">
                    {reading.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {reading.description}
                  </p>
                </div>
              </LiquidGlassCard>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
