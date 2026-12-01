"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={cn("mb-12 max-w-2xl", className)}
    >
      <span className="liquid-glass-pill mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-xs font-medium tracking-wider text-sky-600 uppercase dark:text-sky-300">
        <span className="h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-sky-400" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-ink-secondary sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
