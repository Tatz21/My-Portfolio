"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Code2, Smartphone, TrendingUp } from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { cn } from "@/lib/utils";

interface CodeTab {
  id: string;
  filename: string;
  label: string;
  icon: typeof Code2;
  statusText: string;
  lines: { num: string; text: string; color?: string }[];
}

const codeTabs: CodeTab[] = [
  {
    id: "fullstack",
    filename: "server.ts",
    label: "Full-Stack",
    icon: Code2,
    statusText: "API 200 OK · MongoDB + Firebase Connected",
    lines: [
      { num: "01", text: "import { NextResponse } from 'next/server';", color: "text-indigo-400" },
      { num: "02", text: "import { db } from '@/lib/mongodb';", color: "text-sky-300" },
      { num: "03", text: "", color: "text-slate-400" },
      { num: "04", text: "export async function POST(req: Request) {", color: "text-amber-300" },
      { num: "05", text: "  const payload = await req.json();", color: "text-slate-200" },
      { num: "06", text: "  const order = await db.orders.create(payload);", color: "text-emerald-300" },
      { num: "07", text: "  return NextResponse.json({ ok: true, order });", color: "text-sky-300" },
      { num: "08", text: "}", color: "text-amber-300" },
    ],
  },
  {
    id: "mobile",
    filename: "main.dart",
    label: "Flutter App",
    icon: Smartphone,
    statusText: "Android & iOS Build · 60fps Ready",
    lines: [
      { num: "01", text: "import 'package:flutter/material.dart';", color: "text-indigo-400" },
      { num: "02", text: "import 'package:firebase_core/firebase_core.dart';", color: "text-sky-300" },
      { num: "03", text: "", color: "text-slate-400" },
      { num: "04", text: "Future<void> main() async {", color: "text-amber-300" },
      { num: "05", text: "  WidgetsFlutterBinding.ensureInitialized();", color: "text-slate-200" },
      { num: "06", text: "  await Firebase.initializeApp();", color: "text-emerald-300" },
      { num: "07", text: "  runApp(const DebdipMobileApp());", color: "text-sky-300" },
      { num: "08", text: "}", color: "text-amber-300" },
    ],
  },
  {
    id: "growth",
    filename: "growth.config.ts",
    label: "SEO & Ads",
    icon: TrendingUp,
    statusText: "Core Web Vitals 99 · ROAS Optimized",
    lines: [
      { num: "01", text: "export const growthStrategy = {", color: "text-amber-300" },
      { num: "02", text: "  technicalSEO: ['Schema.org', 'Core Web Vitals'],", color: "text-emerald-300" },
      { num: "03", text: "  analytics: ['GA4', 'Search Console'],", color: "text-sky-300" },
      { num: "04", text: "  paidChannels: ['Meta Ads', 'Google Ads'],", color: "text-indigo-300" },
      { num: "05", text: "  ecommerce: ['Shopify', 'WooCommerce'],", color: "text-slate-200" },
      { num: "06", text: "  goal: 'Traffic -> Conversions',", color: "text-emerald-300" },
      { num: "07", text: "};", color: "text-amber-300" },
    ],
  },
];

export function HeroCodeWorkbench() {
  const [activeTabId, setActiveTabId] = useState("fullstack");
  const [visibleLines, setVisibleLines] = useState(8);

  const activeTab =
    codeTabs.find((t) => t.id === activeTabId) ?? codeTabs[0];

  const handleSelectTab = (tabId: string) => {
    setActiveTabId(tabId);
    setVisibleLines(1);
  };

  useEffect(() => {
    if (visibleLines >= activeTab.lines.length) return;
    const timer = setTimeout(() => {
      setVisibleLines((prev) => prev + 1);
    }, 105);
    return () => clearTimeout(timer);
  }, [visibleLines, activeTab.lines.length]);

  return (
    <LiquidGlassCard tilt glowColor="cyan" className="overflow-hidden p-0">
      {/* IDE Window Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-slate-950/90 px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
        </div>

        {/* Interactive File Tabs */}
        <div className="flex items-center gap-1">
          {codeTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTab(tab.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors",
                  isActive
                    ? "bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/40"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                )}
              >
                <Icon className="h-3 w-3" />
                <span>{tab.filename}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Typing Code Area */}
      <div className="min-h-[250px] bg-slate-950/85 p-5 font-mono text-xs leading-6 sm:text-[13px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="space-y-0.5"
          >
            {activeTab.lines.slice(0, visibleLines).map((line) => (
              <motion.div
                key={line.num}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.18 }}
                className="flex gap-4"
              >
                <span className="w-5 shrink-0 text-right text-slate-600 select-none">
                  {line.num}
                </span>
                <span className={cn("whitespace-pre-wrap", line.color)}>
                  {line.text}
                </span>
              </motion.div>
            ))}

            {/* Blinking Caret */}
            <div className="flex gap-4 pt-1">
              <span className="w-5 shrink-0" />
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.9, repeat: Infinity }}
                className="inline-block h-4 w-2 bg-sky-400"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Terminal / Build Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-slate-900/90 px-4 py-2.5 font-mono text-[11px] text-slate-300">
        <span className="inline-flex items-center gap-1.5 text-emerald-400">
          <CheckCircle2 className="h-3.5 w-3.5" />
          {activeTab.statusText}
        </span>
        <span className="text-slate-400">UTF-8 · TypeScript / Dart</span>
      </div>

      {/* Key Metrics Footer inside Card */}
      <div className="grid grid-cols-3 gap-3 border-t border-[var(--border-hairline)] px-5 py-4 tabular-nums">
        <div>
          <p className="font-display text-xl font-bold text-ink sm:text-2xl">
            Full-Stack
          </p>
          <p className="text-[11px] text-ink-muted">Web &amp; Mobile Apps</p>
        </div>
        <div>
          <p className="font-display text-xl font-bold text-ink sm:text-2xl">
            SEO &amp; Ads
          </p>
          <p className="text-[11px] text-ink-muted">Organic &amp; Paid Growth</p>
        </div>
        <div>
          <p className="font-display text-xl font-bold text-ink sm:text-2xl">
            E-comm
          </p>
          <p className="text-[11px] text-ink-muted">Shopify &amp; Woo</p>
        </div>
      </div>
    </LiquidGlassCard>
  );
}
