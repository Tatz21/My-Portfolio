import type { Metadata, Viewport } from "next";
import {
  Space_Grotesk,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { LiquidCanvas } from "@/components/ui/LiquidCanvas";
import { FloatingDock } from "@/components/navigation/FloatingDock";
import { MobileAppHeader } from "@/components/navigation/MobileAppHeader";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Debdip · Full-Stack & Motion Engineer",
  description:
    "Developer portfolio of Debdip — Full-Stack Engineering, Kinetic UI, Liquid Glass design systems, Case Studies, and Shipped Apps.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Debdip",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6fb" },
    { media: "(prefers-color-scheme: dark)", color: "#05070c" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-sky-500/30 selection:text-sky-900 dark:selection:text-sky-100">
        <ThemeProvider>
          <SmoothScrollProvider>
            <LiquidCanvas />
            <MobileAppHeader />
            <main className="relative z-10 flex-1 pb-24">{children}</main>
            <FloatingDock />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
