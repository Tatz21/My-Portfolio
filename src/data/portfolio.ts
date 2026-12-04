export type TechCategory =
  | "Mobile App Development"
  | "Frontend Development"
  | "Backend Development"
  | "Databases & Storage"
  | "Cloud & Backend Services"
  | "Dev Tools & VCS"
  | "E-commerce & CMS"
  | "SEO & Digital Marketing";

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
    handle: "@tatz_p",
    location: "Kolkata, India · Remote Worldwide",
    availability: "Available for freelance & full-time roles",
    roles: [
      "Full-Stack Developer",
      "Flutter & Android App Developer",
      "Digital Marketer & SEO Specialist",
      "E-commerce & Web Builder",
    ],
    headline: "Building scalable apps, fast websites, and measurable digital growth.",
    bio: "I'm Debdip, a Full-Stack Developer and Digital Marketer from Kolkata. I build end-to-end web and mobile applications with React, Next.js, Node.js, and Flutter, and help businesses grow with technical SEO, high-converting funnels, and data-driven campaigns.",
    email: "mondaldebdip1999@gmail.com",
    resumeUrl: "#contact",
    socials: [
      { name: "GitHub", handle: "github.com/Tatz21", url: "https://github.com/Tatz21" },
      {
        name: "LinkedIn",
        handle: "in/debdip-m",
        url: "https://www.linkedin.com/in/debdip-m-6b9837129/",
      },
      { name: "X / Twitter", handle: "@tatz_p", url: "https://x.com/tatz_p" },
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
        "Cross-platform mobile and Android apps built with Flutter, Dart, Firebase, and REST APIs for smooth gestures, offline reliability, and native feel.",
      tags: ["Flutter", "Dart", "Android", "Firebase"],
      accent: "emerald",
      span: "normal",
    },
    {
      id: "web-dev",
      title: "Web Development",
      subtitle: "Modern Web & E-commerce",
      description:
        "Fast, responsive websites, web apps, and e-commerce storefronts built with React, Next.js, Vue.js, WordPress, and Shopify.",
      tags: ["React / Next.js", "Vue.js", "Shopify", "WordPress"],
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
    // 1. Mobile App Development
    { name: "Flutter", category: "Mobile App Development", experience: "Core", highlight: true },
    { name: "Dart", category: "Mobile App Development", experience: "Core", highlight: true },
    { name: "Android Development", category: "Mobile App Development", experience: "Production" },
    { name: "Firebase Integration", category: "Mobile App Development", experience: "Production" },
    { name: "REST API Integration", category: "Mobile App Development", experience: "Production" },

    // 2. Frontend Development
    { name: "React.js", category: "Frontend Development", experience: "Core", highlight: true },
    { name: "Next.js", category: "Frontend Development", experience: "Core", highlight: true },
    { name: "Vue.js", category: "Frontend Development", experience: "Production" },
    { name: "JavaScript", category: "Frontend Development", experience: "Core", highlight: true },
    { name: "TypeScript", category: "Frontend Development", experience: "Core", highlight: true },
    { name: "HTML5", category: "Frontend Development", experience: "Core" },
    { name: "CSS3", category: "Frontend Development", experience: "Core" },
    { name: "Tailwind CSS", category: "Frontend Development", experience: "Core", highlight: true },
    { name: "Responsive UI/UX Development", category: "Frontend Development", experience: "Core" },

    // 3. Backend Development
    { name: "Node.js", category: "Backend Development", experience: "Core", highlight: true },
    { name: "Express.js", category: "Backend Development", experience: "Core" },
    { name: "REST APIs", category: "Backend Development", experience: "Core" },
    { name: "Firebase", category: "Backend Development", experience: "Production" },
    { name: "Cloud Functions", category: "Backend Development", experience: "Production" },
    { name: "Authentication & Authorization", category: "Backend Development", experience: "Core" },
    { name: "Server-side Development", category: "Backend Development", experience: "Core" },

    // 4. Databases & Storage
    { name: "MongoDB", category: "Databases & Storage", experience: "Core", highlight: true },
    { name: "Firebase Firestore", category: "Databases & Storage", experience: "Core" },
    { name: "Firebase Realtime Database", category: "Databases & Storage", experience: "Production" },
    { name: "MySQL", category: "Databases & Storage", experience: "Production" },
    { name: "Cloud Storage", category: "Databases & Storage", experience: "Production" },

    // 5. Cloud & Backend Services
    { name: "Firebase", category: "Cloud & Backend Services", experience: "Core", highlight: true },
    { name: "Google Cloud", category: "Cloud & Backend Services", experience: "Production" },
    { name: "Vercel", category: "Cloud & Backend Services", experience: "Core" },
    { name: "Netlify", category: "Cloud & Backend Services", experience: "Production" },
    { name: "Cloudinary", category: "Cloud & Backend Services", experience: "Production" },

    // 6. Development Tools & Version Control
    { name: "Git", category: "Dev Tools & VCS", experience: "Core" },
    { name: "GitHub", category: "Dev Tools & VCS", experience: "Core" },
    { name: "VS Code", category: "Dev Tools & VCS", experience: "Daily" },
    { name: "Postman", category: "Dev Tools & VCS", experience: "Daily" },
    { name: "npm", category: "Dev Tools & VCS", experience: "Daily" },
    { name: "Docker", category: "Dev Tools & VCS", experience: "Production", highlight: true },

    // 7. E-commerce & CMS
    { name: "WordPress", category: "E-commerce & CMS", experience: "Production", highlight: true },
    { name: "Shopify", category: "E-commerce & CMS", experience: "Production", highlight: true },
    { name: "WooCommerce", category: "E-commerce & CMS", experience: "Production" },

    // 8. SEO & Digital Marketing
    { name: "Technical SEO", category: "SEO & Digital Marketing", experience: "Core", highlight: true },
    { name: "On-Page & Off-Page SEO", category: "SEO & Digital Marketing", experience: "Production" },
    { name: "Schema.org & Core Web Vitals", category: "SEO & Digital Marketing", experience: "Production" },
    { name: "Google Search Console & GA4", category: "SEO & Digital Marketing", experience: "Core" },
    { name: "Meta & Google Ads", category: "SEO & Digital Marketing", experience: "Production" },
    { name: "Conversion Rate Optimization", category: "SEO & Digital Marketing", experience: "Production" },
    { name: "Social Media & Content Strategy", category: "SEO & Digital Marketing", experience: "Production" },
  ] as TechItem[],

  education: [
    {
      id: "btech",
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Techno India University",
      period: "2018 - 2022",
      location: "West Bengal, India",
      gpaOrHonors: "8.5 CGPA",
      highlights: [
        "Focused on full-stack web engineering, mobile app development, data structures, and database systems.",
        "Built and shipped real-world web and Android/Flutter projects alongside coursework.",
        "Collaborated on team software projects, API integrations, and cloud deployments.",
      ],
    },
    {
      id: "hs",
      degree: "Higher Secondary (Science & Computer Science)",
      institution: "Tehatta High School",
      period: "2016 - 2018",
      location: "West Bengal, India",
      gpaOrHonors: "7.9 CGPA",
      highlights: [
        "Completed Higher Secondary education with a strong foundation in Mathematics and Science.",
        "Started building early web pages and programming fundamentals.",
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
      id: "thetimeliners",
      title: "Thetimeliners Kolkata",
      kind: "Side Gig",
      description:
        "Video editing studio crafting high-retention cuts, color grading, motion graphics, and commercial reels.",
      metricOrTag: "Video Editing Studio",
      accent: "cyan",
    },
    {
      id: "lumina-studio",
      title: "Lumina Studio",
      kind: "Side Gig",
      description:
        "Wedding photography and cinematic shooting studio capturing candid stories, lighting, and timeless frames.",
      metricOrTag: "Wedding & Shoot Studio",
      accent: "indigo",
    },
    {
      id: "spotify",
      title: "Bumping Spotify",
      kind: "Hobby",
      description:
        "Always coding or editing with headphones on. Live-synced with my Spotify rotation whenever I am online.",
      metricOrTag: "Now Playing",
      link: "https://open.spotify.com",
      accent: "emerald",
    },
    {
      id: "street-photo",
      title: "Street Photography",
      kind: "Hobby",
      description:
        "Wandering Kolkata streets every now and then to catch raw light, shadows, and everyday human moments.",
      metricOrTag: "Sometimes · 35mm",
      accent: "amber",
    },
    {
      id: "reading",
      title: "Reading Fiction & Business",
      kind: "Hobby",
      description:
        "Switching between immersive fiction worlds and sharp books on business strategy, systems, and founder craft.",
      metricOrTag: "Fiction · Business",
      accent: "cyan",
    },
  ] as SideGigOrHobby[],
};
