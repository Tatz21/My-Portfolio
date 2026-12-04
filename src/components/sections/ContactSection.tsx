"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail, Send, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";

export function ContactSection() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="relative pt-16 pb-20 sm:pt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          title="Let's build something unforgettable."
          description="Open to ambitious product teams, freelance collaborations, and interesting technical conversations."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Direct Email & Socials */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <LiquidGlassCard tilt glowColor="cyan" className="p-5 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs text-sky-600 dark:text-sky-300">
                <Mail className="h-4 w-4" />
                <span>DIRECT LINE</span>
              </div>
              <h2 className="mt-3 break-all font-display text-lg font-bold text-ink sm:text-2xl">
                {profile.email}
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                Usually replies within 24 hours. Copy my email or drop a note
                using the form.
              </p>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={copyEmail}
                className="liquid-glass-pill mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-ink"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    Copied to clipboard!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-sky-500" />
                    Copy Email Address
                  </>
                )}
              </motion.button>
            </LiquidGlassCard>

            <LiquidGlassCard tilt={false} glowColor="indigo" className="p-5 sm:p-8">
              <p className="font-mono text-xs text-ink-muted uppercase">
                Elsewhere on the web
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {profile.socials.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -2 }}
                    className="liquid-glass-pill flex min-w-0 items-center justify-between gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-ink transition-colors hover:text-sky-600 dark:hover:text-sky-300"
                  >
                    <div className="min-w-0">
                      <p className="font-display font-semibold">
                        {social.name}
                      </p>
                      <p className="truncate font-mono text-[11px] text-ink-muted">
                        {social.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </motion.a>
                ))}
              </div>
            </LiquidGlassCard>
          </div>

          {/* Right: Interactive Message Form */}
          <div className="min-w-0 lg:col-span-7">
            <LiquidGlassCard tilt={false} glowColor="emerald" className="h-full p-5 sm:p-8">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                  Send a message
                </h2>
                <Sparkles className="h-5 w-5 text-emerald-500 dark:text-emerald-300" />
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs text-ink-secondary"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      placeholder="Ada Lovelace"
                      className="w-full rounded-2xl border border-slate-400/25 bg-white/40 px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-sky-500 focus:outline-none dark:border-white/10 dark:bg-white/5"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs text-ink-secondary"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      placeholder="ada@analytical.org"
                      className="w-full rounded-2xl border border-slate-400/25 bg-white/40 px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-sky-500 focus:outline-none dark:border-white/10 dark:bg-white/5"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs text-ink-secondary"
                  >
                    Project or Idea
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    placeholder="Tell me about what you're building, timeline, or just say hi..."
                    className="w-full resize-none rounded-2xl border border-slate-400/25 bg-white/40 px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-sky-500 focus:outline-none dark:border-white/10 dark:bg-white/5"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </motion.button>

                  {submitted && (
                    <motion.span
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-600 dark:text-emerald-300"
                    >
                      <Check className="h-4 w-4" />
                      Message queued! Thanks for reaching out.
                    </motion.span>
                  )}
                </div>
              </form>
            </LiquidGlassCard>
          </div>
        </div>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 font-mono text-xs text-ink-muted">
          <span>
            © 2026 {profile.name}. Built with Next.js, GSAP, Motion, Lenis &amp;
            Three.js.
          </span>
          <span>Liquid Glass · 3D · Dual Theme</span>
        </footer>
      </div>
    </section>
  );
}
