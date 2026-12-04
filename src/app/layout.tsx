import type { Metadata, Viewport } from "next";
import "@fontsource/bricolage-grotesque/500.css";
import "@fontsource/bricolage-grotesque/700.css";
import "@fontsource/bricolage-grotesque/800.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { LiquidCanvas } from "@/components/ui/LiquidCanvas";
import { FloatingDock } from "@/components/navigation/FloatingDock";
import { MobileAppHeader } from "@/components/navigation/MobileAppHeader";

export const metadata: Metadata = {
  title: "Debdip · Full-Stack Developer & Digital Marketer",
  description:
    "Portfolio of Debdip — Full-Stack Web & Flutter App Developer, E-commerce Builder, Technical SEO, and Digital Marketing Specialist.",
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
    { media: "(prefers-color-scheme: light)", color: "#f4f1ea" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0e10" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body className="min-h-full flex flex-col">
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
