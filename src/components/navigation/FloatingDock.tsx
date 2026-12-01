"use client";

import { useState, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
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
  LayoutGrid,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Who I Am", short: "Home", icon: User },
  { href: "/services", label: "What I Do", short: "Services", icon: Sparkles },
  { href: "/stack", label: "Tech Stack", short: "Stack", icon: Cpu },
  { href: "/education", label: "Education", short: "Edu", icon: GraduationCap },
  { href: "/portfolio", label: "Portfolio", short: "Work", icon: Briefcase },
  { href: "/side-gigs", label: "Side Gigs", short: "Gigs", icon: Gamepad2 },
  { href: "/contact", label: "Contact", short: "Contact", icon: Mail },
];

const mobilePrimaryHrefs = new Set(["/", "/stack", "/portfolio", "/contact"]);
const mobilePrimaryItems = navItems.filter((i) => mobilePrimaryHrefs.has(i.href));
const mobileDrawerItems = navItems.filter((i) => !mobilePrimaryHrefs.has(i.href));

export function FloatingDock() {
  const pathname = usePathname();
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const toggleRef = useRef<HTMLButtonElement>(null);

  const isDrawerRouteActive = mobileDrawerItems.some((item) =>
    pathname.startsWith(item.href)
  );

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
    <>
      {/* Desktop Floating Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 hidden justify-center px-4 md:flex">
        <motion.nav
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Primary Portfolio Navigation"
          className="liquid-glass-pill pointer-events-auto flex items-center gap-1 rounded-full px-2.5 py-2 shadow-xl"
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
                  "relative flex h-10 items-center justify-center rounded-full px-3 transition-colors",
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
                  animate={{ scale: isHovered ? 1.1 : 1 }}
                  transition={{ type: "spring", stiffness: 450, damping: 25 }}
                  className="relative z-10 flex items-center gap-1.5"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden text-xs font-semibold tracking-tight lg:inline">
                    {label}
                  </span>
                </motion.span>
              </Link>
            );
          })}

          <div className="mx-1 h-4 w-px bg-[var(--border-hairline)]" />

          <button
            ref={toggleRef}
            type="button"
            onClick={handleThemeToggle}
            aria-label="Toggle dark and light theme"
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-ink transition-transform hover:scale-105 active:scale-95"
          >
            {mounted ? (
              resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-ink" />
              )
            ) : (
              <Sun className="h-4 w-4 opacity-50" />
            )}
          </button>
        </motion.nav>
      </div>

      {/* Mobile Native PWA Bottom Tab Bar */}
      <nav
        aria-label="Mobile PWA Navigation"
        className="pwa-safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] backdrop-blur-2xl md:hidden"
      >
        <div className="grid h-16 grid-cols-5 items-center px-2">
          {mobilePrimaryItems.map(({ href, short, icon: Icon }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                onClick={() => setDrawerOpen(false)}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-1 py-1.5 transition-transform active:scale-90",
                  isActive ? "text-[var(--accent-primary)]" : "text-ink-muted"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-tab-indicator"
                    className="absolute top-0 h-0.5 w-8 rounded-full bg-[var(--accent-primary)]"
                  />
                )}
                <Icon className="h-5 w-5" />
                <span className="text-[10px] font-semibold">{short}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className={cn(
              "relative flex flex-col items-center justify-center gap-1 py-1.5 transition-transform active:scale-90",
              drawerOpen || isDrawerRouteActive
                ? "text-[var(--accent-primary)]"
                : "text-ink-muted"
            )}
          >
            {isDrawerRouteActive && !drawerOpen && (
              <span className="absolute top-0 h-0.5 w-8 rounded-full bg-[var(--accent-primary)]" />
            )}
            <LayoutGrid className="h-5 w-5" />
            <span className="text-[10px] font-semibold">More</span>
          </button>
        </div>
      </nav>

      {/* Mobile PWA App Drawer Sheet */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-40 flex items-end bg-black/50 backdrop-blur-sm md:hidden"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="atelier-surface w-full rounded-t-3xl px-5 pt-4 pb-24"
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[var(--border-strong)]" />
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-wider text-ink-muted uppercase">
                  All Pages
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close drawer"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] text-ink-muted"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {mobileDrawerItems.map(({ href, label, icon: Icon }) => {
                  const isActive = pathname.startsWith(href);
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setDrawerOpen(false)}
                      className={cn(
                        "flex flex-col items-center justify-center gap-2 rounded-2xl border p-4 text-center transition-transform active:scale-95",
                        isActive
                          ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 text-ink"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-display text-xs font-semibold">
                        {label}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
