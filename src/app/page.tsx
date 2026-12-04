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
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";

const portalCards = [
  {
    href: "/services",
    title: "What I Do",
    description:
      "Full stack development, app & web development, digital marketing & SEO.",
    icon: Sparkles,
    glow: "cyan" as const,
  },
  {
    href: "/stack",
    title: "Tech Stacks",
    description: "Flutter, React, Next.js, Vue, Node.js, Firebase, Cloud & SEO.",
    icon: Cpu,
    glow: "indigo" as const,
  },
  {
    href: "/education",
    title: "Education",
    description: "Computer Science degree, leadership & systems research.",
    icon: GraduationCap,
    glow: "emerald" as const,
  },
  {
    href: "/portfolio",
    title: "Portfolio & Experience",
    description: "Case studies with screenshots, career roles & all shipped apps.",
    icon: Briefcase,
    glow: "cyan" as const,
  },
  {
    href: "/side-gigs",
    title: "Side Gigs & Hobbies",
    description:
      "Thetimeliners Kolkata, Lumina Studio, live Spotify, street photo & reading.",
    icon: Gamepad2,
    glow: "amber" as const,
  },
  {
    href: "/contact",
    title: "Contact & Socials",
    description: "Direct email, message form & social links.",
    icon: Mail,
    glow: "emerald" as const,
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* 3D Liquid Glass Portal Grid */}
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
            Explore Portfolio
          </h2>
          <span className="font-mono text-xs text-ink-muted">
            Full-Stack · Mobile · SEO &amp; Marketing
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portalCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link key={card.href} href={card.href} className="block h-full">
                <LiquidGlassCard
                  tilt
                  glowColor={card.glow}
                  className="h-full p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="liquid-glass-pill flex h-11 w-11 items-center justify-center rounded-2xl text-sky-600 dark:text-sky-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-500" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {card.description}
                  </p>
                </LiquidGlassCard>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
