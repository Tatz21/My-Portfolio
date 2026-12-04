"use client";

import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface LiquidGlassCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  tilt?: boolean;
  onClick?: () => void;
  glowColor?: "cyan" | "indigo" | "emerald" | "amber";
}

const glowMap = {
  cyan: "rgba(56, 189, 248, 0.24)",
  indigo: "rgba(129, 140, 248, 0.24)",
  emerald: "rgba(52, 211, 153, 0.24)",
  amber: "rgba(251, 191, 36, 0.22)",
};

export function LiquidGlassCard({
  children,
  className,
  innerClassName,
  tilt = true,
  onClick,
  glowColor = "cyan",
}: LiquidGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });
  const [transform, setTransform] = useState("");

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && !window.matchMedia("(hover: hover)").matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y, active: true });

    if (tilt) {
      const rotateY = ((x - 50) / 50) * 7;
      const rotateX = ((50 - y) / 50) * 7;
      setTransform(
        `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0) scale3d(1.015, 1.015, 1.015)`
      );
    }
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
    if (tilt) setTransform("");
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transformStyle: "preserve-3d",
        ...(transform ? { transform } : {}),
      }}
      className={cn(
        "liquid-glass group relative overflow-hidden rounded-3xl",
        onClick && "cursor-pointer",
        className
      )}
    >
      {/* Top specular glass bevel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-white/35"
      />

      {/* Cursor-tracking liquid specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}% ${coords.y}%, ${glowMap[glowColor]}, transparent 60%)`,
        }}
      />

      {/* Specular refraction ring on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          boxShadow: "inset 0 0 0 1px var(--glass-specular)",
        }}
      />

      <div
        className={cn("relative z-10", innerClassName)}
        style={{ transform: "translateZ(16px)" }}
      >
        {children}
      </div>
    </div>
  );
}
