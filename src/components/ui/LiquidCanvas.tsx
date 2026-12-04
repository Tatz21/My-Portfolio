"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { Renderer, Program, Mesh, Triangle } from "ogl";

const vertexShader = /* glsl */ `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform float uDark;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    vec2 mouseOffset = (uMouse - 0.5) * 0.45;
    float t = uTime * 0.16;

    float q = fbm(p * 1.4 + vec2(t * 0.6, -t * 0.4) + mouseOffset);
    float r = fbm(p * 1.8 + q * 1.6 + vec2(-t * 0.5, t * 0.35));
    float f = fbm(p * 1.2 + r * 1.3);

    // Dark theme: Obsidian Mercury Liquid Glass
    vec3 darkBase = vec3(0.020, 0.027, 0.051);
    vec3 darkCyan = vec3(0.06, 0.36, 0.54);
    vec3 darkIndigo = vec3(0.20, 0.16, 0.52);
    vec3 darkEmerald = vec3(0.04, 0.32, 0.28);

    vec3 darkCol = mix(darkBase, darkIndigo, smoothstep(0.22, 0.78, f));
    darkCol = mix(darkCol, darkCyan, smoothstep(0.42, 0.90, r) * 0.76);
    darkCol = mix(darkCol, darkEmerald, smoothstep(0.58, 0.95, q) * 0.40);

    // Light theme: Frosted Quartz Liquid Glass
    vec3 lightBase = vec3(0.949, 0.961, 0.988);
    vec3 lightSky = vec3(0.78, 0.90, 0.99);
    vec3 lightLavender = vec3(0.86, 0.84, 0.99);
    vec3 lightMint = vec3(0.80, 0.97, 0.92);

    vec3 lightCol = mix(lightBase, lightLavender, smoothstep(0.24, 0.78, f) * 0.78);
    lightCol = mix(lightCol, lightSky, smoothstep(0.40, 0.88, r) * 0.76);
    lightCol = mix(lightCol, lightMint, smoothstep(0.56, 0.94, q) * 0.48);

    vec3 color = mix(lightCol, darkCol, uDark);

    // Pointer liquid specular aura
    float dist = length(p - (uMouse - 0.5) * vec2(aspect, 1.0));
    float aura = exp(-dist * 2.3) * 0.16;
    vec3 auraTint = mix(vec3(0.2, 0.58, 0.96), vec3(0.22, 0.74, 0.97), uDark);
    color += auraTint * aura;

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function LiquidCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const targetDarkRef = useRef(1);

  useEffect(() => {
    targetDarkRef.current = resolvedTheme === "light" ? 0 : 1;
  }, [resolvedTheme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: Renderer;
    try {
      const isMobile = window.innerWidth < 768;
      renderer = new Renderer({
        alpha: false,
        antialias: false,
        dpr: isMobile ? 0.75 : Math.min(window.devicePixelRatio || 1, 1.5),
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    container.appendChild(gl.canvas);

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: vertexShader,
      fragment: fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: [0.5, 0.5] },
        uResolution: { value: [window.innerWidth, window.innerHeight] },
        uDark: { value: targetDarkRef.current },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let currentDark = targetDarkRef.current;

    const handleResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      program.uniforms.uResolution.value = [
        window.innerWidth,
        window.innerHeight,
      ];
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.tx = e.clientX / Math.max(window.innerWidth, 1);
      mouse.ty = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      currentDark += (targetDarkRef.current - currentDark) * 0.08;

      program.uniforms.uTime.value = elapsed;
      program.uniforms.uMouse.value = [mouse.x, mouse.y];
      program.uniforms.uDark.value = currentDark;

      renderer.render({ scene: mesh });
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    />
  );
}
