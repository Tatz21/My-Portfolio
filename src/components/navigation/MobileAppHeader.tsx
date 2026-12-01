"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  Download,
  Moon,
  Share,
  Sun,
  X,
} from "lucide-react";

const routeTitles: Record<string, string> = {
  "/": "Debdip",
  "/services": "What I Do",
  "/stack": "Tech Stacks",
  "/education": "Education",
  "/portfolio": "Portfolio",
  "/side-gigs": "Side Gigs",
  "/contact": "Contact",
};

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function MobileAppHeader() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallSheet, setShowInstallSheet] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallClick = async () => {
    if (installPrompt) {
      await installPrompt.prompt();
      setInstallPrompt(null);
      return;
    }
    setShowInstallSheet(true);
  };

  const title = routeTitles[pathname] ?? "Debdip";
  const isHome = pathname === "/";

  return (
    <>
      <header className="pwa-safe-top sticky top-0 z-40 border-b border-slate-400/15 bg-white/70 backdrop-blur-2xl md:hidden dark:border-white/10 dark:bg-[#05070c]/75">
        <div className="flex h-14 items-center justify-between px-4">
          {/* Left: App Brand or Native Back */}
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
                    Studio · PWA
                  </p>
                </div>
              </div>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-sm font-semibold text-ink active:opacity-70"
              >
                <ChevronLeft className="h-5 w-5 text-sky-500 dark:text-sky-300" />
                <span className="font-display text-base font-bold">{title}</span>
              </Link>
            )}
          </div>

          {/* Right: Install App + Theme Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleInstallClick}
              aria-label="Install app"
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-sky-700 active:scale-95 dark:text-sky-300"
            >
              <Download className="h-3.5 w-3.5" />
              <span>App</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-400/20 bg-white/50 text-ink active:scale-95 dark:border-white/10 dark:bg-white/5"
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
        </div>
      </header>

      {/* Native-style Install / Add to Home Screen Bottom Sheet */}
      <AnimatePresence>
        {showInstallSheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowInstallSheet(false)}
            className="fixed inset-0 z-[70] flex items-end bg-slate-950/60 backdrop-blur-sm md:hidden"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass pwa-safe-bottom w-full rounded-t-3xl p-6"
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-slate-400/40" />
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-indigo-500 to-emerald-400 font-display text-xl font-bold text-white">
                    D
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">
                      Install Debdip Studio
                    </h3>
                    <p className="text-xs text-ink-secondary">
                      Launch full-screen from your Home Screen
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowInstallSheet(false)}
                  aria-label="Close install sheet"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-400/20 text-ink-muted"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-2.5 rounded-2xl border border-slate-400/20 bg-white/40 p-4 text-xs text-ink-secondary dark:border-white/10 dark:bg-white/5">
                <p className="flex items-center gap-2">
                  <Share className="h-4 w-4 shrink-0 text-sky-500" />
                  <span>
                    <strong>iOS Safari:</strong> Tap <strong>Share</strong> →{" "}
                    <strong>Add to Home Screen</strong>.
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Download className="h-4 w-4 shrink-0 text-emerald-500" />
                  <span>
                    <strong>Android Chrome:</strong> Open menu (⋮) →{" "}
                    <strong>Install app</strong>.
                  </span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
