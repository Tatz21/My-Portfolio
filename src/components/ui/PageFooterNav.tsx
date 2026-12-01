"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface PageFooterNavProps {
  prev?: { href: string; label: string };
  next?: { href: string; label: string };
}

export function PageFooterNav({ prev, next }: PageFooterNavProps) {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-8">
        {prev ? (
          <Link
            href={prev.href}
            className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-ink transition-transform hover:-translate-x-0.5 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 text-sky-500 dark:text-sky-300" />
            {prev.label}
          </Link>
        ) : (
          <div />
        )}

        {next && (
          <Link
            href={next.href}
            className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-ink transition-transform hover:translate-x-0.5 sm:text-sm"
          >
            {next.label}
            <ArrowRight className="h-4 w-4 text-sky-500 dark:text-sky-300" />
          </Link>
        )}
      </div>
    </div>
  );
}
