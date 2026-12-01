"use client";

import { useState, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion } from "motion/react";
import {
  User,
  Sparkles,
  Cpu,
  GraduationCap,
  Briefcase,
  Gamepad2,
  Mail,
  Sun,
  Moon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Who I Am", icon: User },
  { href: "/services", label: "What I Do", icon: Sparkles },
  { href: "/stack", label: "Tech Stack", icon: Cpu },
  { href: "/education", label: "Education", icon: GraduationCap },
  { href: "/portfolio", label: "Portfolio", icon: Briefcase },
  { href: "/side-gigs", label: "Side Gigs", icon: Gamepad2 },
  { href: "/contact", label: "Contact", icon: Mail },
];

export function FloatingDock() {
  const pathname = usePathname();
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const toggleRef = useRef<HTMLButtonElement>(null);

  const handleThemeToggle = () => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    const btn = toggleRef.current;

    type DocWithTransition = Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
      };
    };

    const doc = document as DocWithTransition;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!doc.startViewTransition || prefersReducedMotion || !btn) {
      setTheme(nextTheme);
      return;
    }

    const rect = btn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(() => {
      setTheme(nextTheme);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 550,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      <motion.nav
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary Portfolio Navigation"
        className="liquid-glass-pill pointer-events-auto flex items-center gap-1 rounded-full px-2.5 py-2 sm:gap-1.5 sm:px-3"
      >
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          const isHovered = hoveredHref === href;

          return (
            <Link
              key={href}
              href={href}
              onMouseEnter={() => setHoveredHref(href)}
              onMouseLeave={() => setHoveredHref(null)}
              aria-label={label}
              className={cn(
                "relative flex h-10 w-10 items-center justify-center rounded-full transition-colors sm:h-10 sm:w-auto sm:px-3",
                isActive
                  ? "text-sky-600 dark:text-sky-300"
                  : "text-ink-secondary hover:text-ink"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="dock-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-sky-500/15 ring-1 ring-sky-500/35 dark:bg-sky-400/15 dark:ring-sky-400/35"
                />
              )}
              <motion.span
                animate={{ scale: isHovered ? 1.15 : 1 }}
                transition={{ type: "spring", stiffness: 450, damping: 25 }}
                className="relative z-10 flex items-center gap-1.5"
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="hidden text-xs font-medium tracking-tight lg:inline">
                  {label}
                </span>
              </motion.span>
            </Link>
          );
        })}

        <div className="mx-1 h-5 w-px bg-slate-400/25 dark:bg-white/15" />

        <button
          ref={toggleRef}
          type="button"
          onClick={handleThemeToggle}
          aria-label="Toggle dark and light theme"
          className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink transition-transform hover:scale-105 active:scale-95"
        >
          {mounted ? (
            resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-300" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-600" />
            )
          ) : (
            <Sun className="h-4 w-4 opacity-50" />
          )}
        </button>
      </motion.nav>
    </div>
  );
}
