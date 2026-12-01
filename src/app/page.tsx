import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Cpu,
  Gamepad2,
  GraduationCap,
  Mail,
  Sparkles,
} from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";

const directoryRows = [
  {
    num: "01",
    href: "/services",
    title: "What I Do",
    tag: "Capabilities",
    description: "Full-stack architecture, kinetic UI & cross-platform apps.",
    icon: Sparkles,
    accent: "group-hover:text-sky-500 dark:group-hover:text-sky-300",
  },
  {
    num: "02",
    href: "/stack",
    title: "Tech Stacks",
    tag: "Toolkit",
    description: "Next.js, React 19, TypeScript, GSAP, Motion, WebGL & Cloud.",
    icon: Cpu,
    accent: "group-hover:text-indigo-500 dark:group-hover:text-indigo-300",
  },
  {
    num: "03",
    href: "/education",
    title: "Education",
    tag: "Academic",
    description: "Computer Science degree, leadership & systems research.",
    icon: GraduationCap,
    accent: "group-hover:text-emerald-500 dark:group-hover:text-emerald-300",
  },
  {
    num: "04",
    href: "/portfolio",
    title: "Portfolio & Experience",
    tag: "Case Studies",
    description: "Case studies with screenshots, career roles & all shipped apps.",
    icon: Briefcase,
    accent: "group-hover:text-sky-500 dark:group-hover:text-sky-300",
  },
  {
    num: "05",
    href: "/side-gigs",
    title: "Side Gigs & Hobbies",
    tag: "Playground",
    description: "Micro-SaaS, creative GLSL shaders, photography & coffee.",
    icon: Gamepad2,
    accent: "group-hover:text-amber-500 dark:group-hover:text-amber-300",
  },
  {
    num: "06",
    href: "/contact",
    title: "Contact & Socials",
    tag: "Connect",
    description: "Direct email, message form & social links.",
    icon: Mail,
    accent: "group-hover:text-emerald-500 dark:group-hover:text-emerald-300",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Editorial Index Directory (No repetitive card boxes) */}
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <div className="mb-4 flex items-center justify-between border-b border-slate-400/20 pb-3">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-ink-muted uppercase">
            Index · Explore Pages
          </h2>
          <span className="font-mono text-xs text-ink-muted">
            01 — 06
          </span>
        </div>

        <div className="divide-y divide-slate-400/15 dark:divide-white/10">
          {directoryRows.map((row) => {
            const Icon = row.icon;
            return (
              <Link
                key={row.href}
                href={row.href}
                className="group relative flex flex-col justify-between gap-3 rounded-2xl px-3 py-5 transition-all duration-300 hover:bg-white/45 hover:px-5 sm:flex-row sm:items-center dark:hover:bg-white/[0.04]"
              >
                <div className="flex items-center gap-4 sm:gap-6">
                  <span className="font-mono text-xs text-ink-muted">
                    {row.num}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-400/20 bg-white/40 text-ink-secondary transition-colors dark:border-white/10 dark:bg-white/5">
                    <Icon className={`h-4 w-4 transition-colors ${row.accent}`} />
                  </span>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                        {row.title}
                      </h3>
                      <span className="rounded-full border border-slate-400/20 px-2.5 py-0.5 font-mono text-[10px] text-ink-muted dark:border-white/10">
                        {row.tag}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-ink-secondary">
                      {row.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end font-mono text-xs font-medium text-ink-muted transition-colors group-hover:text-ink sm:self-center">
                  <span className="hidden sm:inline">Open</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-400/20 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-sky-500/40 dark:border-white/10">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
