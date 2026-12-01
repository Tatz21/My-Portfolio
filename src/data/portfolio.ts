export type TechCategory = "Frontend" | "Backend" | "Mobile & Apps" | "Cloud & AI";

export interface TechItem {
  name: string;
  category: TechCategory;
  experience: string;
  highlight?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  accent: "cyan" | "indigo" | "emerald" | "amber";
  span: "wide" | "normal";
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  gpaOrHonors?: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  role: string;
  coverImage: string;
  screenshots: { src: string; caption: string }[];
  problem: string;
  solution: string;
  architecture: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
}

export type AppCategory = "Web Apps" | "Mobile & Desktop" | "Websites";

export interface ShippedApp {
  id: string;
  name: string;
  description: string;
  category: AppCategory;
  status: "Live" | "Beta" | "Open Source";
  stack: string[];
  liveUrl: string;
  repoUrl?: string;
}

export interface SideGigOrHobby {
  id: string;
  title: string;
  kind: "Side Gig" | "Hobby" | "Experiment";
  description: string;
  metricOrTag: string;
  link?: string;
  accent: "cyan" | "indigo" | "emerald" | "amber";
}

export const portfolioData = {
  profile: {
    name: "Debdip",
    handle: "@debdip.dev",
    location: "India · Remote Worldwide",
    availability: "Available for select projects & full-time roles",
    roles: [
      "Full-Stack Engineer",
      "Motion & UI Architect",
      "Cross-Platform App Builder",
      "Creative Technologist",
    ],
    headline: "Crafting liquid-smooth digital products & kinetic interfaces.",
    bio: "I'm Debdip — a product-minded software engineer obsessed with the intersection of resilient backend architecture, 60fps micro-interactions, and tactile Liquid Glass interfaces. I turn complex ideas into fast, memorable web and mobile experiences.",
    email: "hello@debdip.dev",
    resumeUrl: "#contact",
    socials: [
      { name: "GitHub", handle: "github.com/debdip", url: "https://github.com" },
      { name: "LinkedIn", handle: "in/debdip", url: "https://linkedin.com" },
      { name: "X / Twitter", handle: "@debdip_dev", url: "https://x.com" },
      { name: "Dribbble", handle: "dribbble.com/debdip", url: "https://dribbble.com" },
    ],
  },

  services: [
    {
      id: "fullstack",
      title: "Full Stack Development",
      subtitle: "End-to-End Architecture",
      description:
        "From database schemas and scalable APIs to responsive client state, I build complete production systems with Next.js, TypeScript, Node.js, and PostgreSQL.",
      tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
      accent: "cyan",
      span: "wide",
    },
    {
      id: "app-dev",
      title: "App Development",
      subtitle: "Mobile & Desktop",
      description:
        "Cross-platform mobile apps with React Native and Expo alongside fast desktop utilities designed for smooth gestures, offline reliability, and native feel.",
      tags: ["React Native", "Expo", "Electron", "Offline-First"],
      accent: "emerald",
      span: "normal",
    },
    {
      id: "web-dev",
      title: "Web Development",
      subtitle: "Interactive & Kinetic UI",
      description:
        "High-craft websites and web apps powered by modern React, GSAP, Motion, and 3D WebGL visuals that load fast and feel memorable on every screen.",
      tags: ["React 19", "Tailwind CSS", "GSAP", "Three.js"],
      accent: "indigo",
      span: "normal",
    },
    {
      id: "digital-marketing",
      title: "Digital Marketing",
      subtitle: "Growth & Conversion",
      description:
        "Data-driven campaigns, conversion-focused landing funnels, social media strategy, and analytics tracking built to turn attention into measurable growth.",
      tags: ["Conversion CRO", "Paid Campaigns", "Analytics", "Funnels"],
      accent: "amber",
      span: "wide",
    },
    {
      id: "seo",
      title: "SEO",
      subtitle: "Search & Performance",
      description:
        "Technical SEO audits, semantic HTML, structured schema markup, Core Web Vitals tuning, and content architecture that help products rank and scale organically.",
      tags: ["Technical SEO", "Core Web Vitals", "Schema.org", "Site Speed"],
      accent: "cyan",
      span: "normal",
    },
  ] as ServiceItem[],

  techStack: [
    { name: "Next.js 16", category: "Frontend", experience: "4+ yrs", highlight: true },
    { name: "React 19", category: "Frontend", experience: "4+ yrs", highlight: true },
    { name: "TypeScript", category: "Frontend", experience: "4+ yrs", highlight: true },
    { name: "Tailwind CSS", category: "Frontend", experience: "4+ yrs" },
    { name: "GSAP & ScrollTrigger", category: "Frontend", experience: "3+ yrs", highlight: true },
    { name: "Motion / Framer", category: "Frontend", experience: "3+ yrs" },
    { name: "WebGL / OGL", category: "Frontend", experience: "2+ yrs" },
    { name: "Node.js", category: "Backend", experience: "4+ yrs", highlight: true },
    { name: "PostgreSQL", category: "Backend", experience: "3+ yrs" },
    { name: "Prisma / Drizzle", category: "Backend", experience: "3+ yrs" },
    { name: "Redis", category: "Backend", experience: "2+ yrs" },
    { name: "GraphQL & REST", category: "Backend", experience: "3+ yrs" },
    { name: "Python / FastAPI", category: "Backend", experience: "2+ yrs" },
    { name: "React Native", category: "Mobile & Apps", experience: "3+ yrs", highlight: true },
    { name: "Expo", category: "Mobile & Apps", experience: "3+ yrs" },
    { name: "Electron", category: "Mobile & Apps", experience: "2+ yrs" },
    { name: "PWA / Offline-First", category: "Mobile & Apps", experience: "3+ yrs" },
    { name: "Docker", category: "Cloud & AI", experience: "3+ yrs" },
    { name: "Vercel & AWS", category: "Cloud & AI", experience: "3+ yrs" },
    { name: "OpenAI / Gemini SDK", category: "Cloud & AI", experience: "2+ yrs", highlight: true },
    { name: "GitHub Actions", category: "Cloud & AI", experience: "3+ yrs" },
  ] as TechItem[],

  education: [
    {
      id: "btech",
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Institute of Engineering & Technology",
      period: "2020 — 2024",
      location: "India",
      gpaOrHonors: "First Class with Distinction · 9.1 CGPA",
      highlights: [
        "Led the Developer Student Club & organized annual 48-hour full-stack hackathons.",
        "Capstone research on real-time collaborative CRDT editors & WebAssembly performance.",
        "Published open-source UI primitives used by student developer teams.",
      ],
    },
    {
      id: "hs",
      degree: "Higher Secondary (Science & Mathematics)",
      institution: "St. Xavier's Senior Secondary School",
      period: "2018 — 2020",
      location: "India",
      gpaOrHonors: "95.4% Aggregate · Computer Science Topper",
      highlights: [
        "Built first web applications and automated Python scripts for school competitions.",
        "Winner of inter-school algorithmic problem-solving & UI design challenge.",
      ],
    },
  ] as EducationItem[],

  caseStudies: [
    {
      id: "aether-studio",
      title: "Aether Studio",
      tagline: "Real-time collaborative canvas & AI design-to-code workspace",
      category: "SaaS · Web App",
      year: "2026",
      role: "Lead Full-Stack & Motion Engineer",
      coverImage: "/projects/aether-1.svg",
      screenshots: [
        {
          src: "/projects/aether-1.svg",
          caption: "Multiplayer Liquid Glass canvas with live cursor presence",
        },
        {
          src: "/projects/aether-2.svg",
          caption: "Instant React + Tailwind code export inspector",
        },
      ],
      problem:
        "Designers and frontend engineers constantly lose fidelity translating interactive motion prototypes into production React code.",
      solution:
        "Built a WebGL-accelerated multiplayer canvas backed by Yjs CRDTs and a streaming AST compiler that outputs clean, accessible React + Motion components.",
      architecture:
        "Next.js App Router frontend, WebSockets room coordinator on Node.js + Redis Pub/Sub, and edge-cached PostgreSQL snapshots.",
      metrics: [
        { label: "Active Teams", value: "1,800+" },
        { label: "Sync Latency", value: "< 28ms" },
        { label: "Lighthouse Score", value: "99/100" },
      ],
      stack: ["Next.js", "TypeScript", "Yjs", "WebGL", "Redis", "PostgreSQL"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      id: "pulse-flow",
      title: "PulseFlow",
      tagline: "Developer observability & latency replay dashboard",
      category: "DevTools · Analytics",
      year: "2025",
      role: "Product Engineer",
      coverImage: "/projects/pulse-1.svg",
      screenshots: [
        {
          src: "/projects/pulse-1.svg",
          caption: "Sub-second flamegraph & edge waterfall trace explorer",
        },
        {
          src: "/projects/pulse-2.svg",
          caption: "Automated anomaly alerts & deployment diffing",
        },
      ],
      problem:
        "Early-stage teams struggle with bloated APM dashboards that take 10+ seconds to query and hide root-cause regressions.",
      solution:
        "Designed a keyboard-first telemetry explorer with virtualized trace waterfalls, instant regex filtering, and AI-assisted regression summaries.",
      architecture:
        "React 19 + TanStack Virtual on the client, ClickHouse-inspired time-series ingestion pipeline, and streaming Server-Sent Events.",
      metrics: [
        { label: "Events / Day", value: "12M+" },
        { label: "Query P95", value: "140ms" },
        { label: "Bundle Size", value: "68 KB" },
      ],
      stack: ["React", "TypeScript", "GSAP", "Node.js", "PostgreSQL", "Docker"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      id: "velox-mobile",
      title: "Velox Focus",
      tagline: "Offline-first habit, deep-work & spatial audio companion app",
      category: "Mobile App · iOS & Android",
      year: "2025",
      role: "Creator & Mobile Engineer",
      coverImage: "/projects/velox-1.svg",
      screenshots: [
        {
          src: "/projects/velox-1.svg",
          caption: "Haptic focus timer with adaptive ambient soundscapes",
        },
        {
          src: "/projects/velox-2.svg",
          caption: "Weekly flow-state heatmaps & streak recovery",
        },
      ],
      problem:
        "Productivity apps overwhelm users with noisy notifications and require constant cloud connectivity just to start a focus session.",
      solution:
        "Engineered an offline-first Expo + React Native app with tactile gesture controls, procedural ambient audio mixing, and zero-account instant start.",
      architecture:
        "Expo Router, SQLite local-first store with optional encrypted cloud sync, and Reanimated 60fps gesture choreography.",
      metrics: [
        { label: "App Downloads", value: "14K+" },
        { label: "App Rating", value: "4.9 ★" },
        { label: "Cold Start", value: "0.4s" },
      ],
      stack: ["React Native", "Expo", "TypeScript", "SQLite", "Reanimated"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
  ] as CaseStudy[],

  experience: [
    {
      id: "exp-1",
      role: "Senior Frontend & Product Engineer",
      company: "NovaCraft Labs",
      period: "2025 — Present",
      location: "Remote",
      type: "Full-Time",
      summary:
        "Leading frontend architecture, design system motion language, and customer-facing AI workflows across flagship SaaS products.",
      achievements: [
        "Architected a unified Liquid Glass component library in React + Tailwind v4, cutting UI feature delivery time by 40%.",
        "Reduced Largest Contentful Paint (LCP) from 2.9s to 0.9s via streaming SSR and selective hydration.",
        "Mentored 4 engineers on TypeScript patterns, accessibility (WCAG AA), and GSAP performance.",
      ],
      stack: ["Next.js", "TypeScript", "GSAP", "Motion", "PostgreSQL"],
    },
    {
      id: "exp-2",
      role: "Full-Stack Software Engineer",
      company: "CloudScale Systems",
      period: "2024 — 2025",
      location: "Bengaluru · Hybrid",
      type: "Full-Time",
      summary:
        "Built real-time analytics dashboards, billing integrations, and developer-facing REST/GraphQL APIs.",
      achievements: [
        "Shipped a multi-tenant webhook & usage-metering engine handling 5M+ daily events with zero downtime.",
        "Redesigned the onboarding flow with interactive guided previews, lifting activation by 27%.",
      ],
      stack: ["React", "Node.js", "Redis", "Docker", "AWS"],
    },
    {
      id: "exp-3",
      role: "Software Engineering Intern",
      company: "PixelForge Studio",
      period: "2023 — 2024",
      location: "Remote",
      type: "Internship",
      summary:
        "Crafted high-conversion marketing sites, WebGL hero experiences, and headless CMS integrations.",
      achievements: [
        "Delivered 6 client websites with custom GSAP scroll choreography and 98+ Lighthouse performance.",
        "Built reusable Shopify & Next.js storefront templates.",
      ],
      stack: ["Next.js", "GSAP", "Three.js", "Tailwind CSS"],
    },
  ] as ExperienceItem[],

  appsAndWebsites: [
    {
      id: "app-1",
      name: "Aether Studio",
      description: "Multiplayer design-to-code canvas with live React export.",
      category: "Web Apps",
      status: "Live",
      stack: ["Next.js", "Yjs", "WebGL"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      id: "app-2",
      name: "PulseFlow APM",
      description: "Keyboard-first latency waterfall & log explorer.",
      category: "Web Apps",
      status: "Live",
      stack: ["React", "Node.js", "ClickHouse"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      id: "app-3",
      name: "Velox Focus",
      description: "Offline-first deep work timer & spatial audio mobile app.",
      category: "Mobile & Desktop",
      status: "Live",
      stack: ["React Native", "Expo", "SQLite"],
      liveUrl: "https://example.com",
    },
    {
      id: "app-4",
      name: "ClipVault",
      description: "Minimal macOS & Windows menubar clipboard history manager.",
      category: "Mobile & Desktop",
      status: "Open Source",
      stack: ["Electron", "TypeScript", "SQLite"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      id: "app-5",
      name: "Kinetix Agency",
      description: "Editorial WebGL showcase website for a creative studio.",
      category: "Websites",
      status: "Live",
      stack: ["Next.js", "GSAP", "OGL"],
      liveUrl: "https://example.com",
    },
    {
      id: "app-6",
      name: "ShaderLab",
      description: "Interactive GLSL fragment shader playground & exporter.",
      category: "Web Apps",
      status: "Beta",
      stack: ["TypeScript", "WebGL2", "Tailwind"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
  ] as ShippedApp[],

  sideGigsAndHobbies: [
    {
      id: "gig-1",
      title: "Weekend Micro-SaaS & UI Kits",
      kind: "Side Gig",
      description:
        "Building niche developer tools, Notion/Figma utilities, and Liquid Glass component packs for indie makers.",
      metricOrTag: "4+ Shipped",
      link: "https://github.com",
      accent: "cyan",
    },
    {
      id: "gig-2",
      title: "Freelance Motion Consulting",
      kind: "Side Gig",
      description:
        "Helping early-stage startups level up their landing pages with 60fps GSAP choreography and conversion-focused polish.",
      metricOrTag: "10+ Launches",
      accent: "indigo",
    },
    {
      id: "hobby-1",
      title: "Generative Shaders & Creative Coding",
      kind: "Experiment",
      description:
        "Writing custom GLSL raymarching sketches, audio-reactive visuals, and physics sandboxes late at night.",
      metricOrTag: "GLSL / Canvas",
      accent: "emerald",
    },
    {
      id: "hobby-2",
      title: "Street Photography & Espresso",
      kind: "Hobby",
      description:
        "Hunting dramatic golden-hour reflections with a 35mm lens and dialing in single-origin pour-overs.",
      metricOrTag: "35mm · Coffee",
      accent: "amber",
    },
  ] as SideGigOrHobby[],
};
