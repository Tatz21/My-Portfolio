"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ChevronLeft, Moon, Sun } from "lucide-react";

const routeTitles: Record<string, string> = {
  "/": "Debdip",
  "/services": "What I Do",
  "/stack": "Tech Stacks",
  "/education": "Education",
  "/portfolio": "Portfolio",
  "/side-gigs": "Side Gigs & Hobbies",
  "/contact": "Contact",
};

export function MobileAppHeader() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const title = routeTitles[pathname] ?? "Debdip";
  const isHome = pathname === "/";

  return (
    <header className="pwa-safe-top sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] backdrop-blur-xl md:hidden">
      <div className="flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-2.5">
          {isHome ? (
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 via-indigo-500 to-emerald-400 font-display text-sm font-bold text-white shadow-sm">
                D
              </span>
              <div className="leading-tight">
                <p className="font-display text-sm font-bold text-ink">
                  Debdip
                </p>
                <p className="font-mono text-[10px] text-ink-muted">
                  Full-Stack · Growth
                </p>
              </div>
            </div>
          ) : (
            <Link
              href="/"
              className="inline-flex touch-manipulation items-center gap-1 py-1 text-sm font-semibold text-ink active:opacity-70"
            >
              <ChevronLeft className="h-5 w-5 text-sky-500 dark:text-sky-300" />
              <span className="font-display text-base font-bold">{title}</span>
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          aria-label="Toggle theme"
          className="flex h-9 w-9 touch-manipulation items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white/50 text-ink active:scale-95 dark:border-white/10 dark:bg-white/5"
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
      </div>
    </header>
  );
}
