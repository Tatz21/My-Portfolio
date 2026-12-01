import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Debdip · Developer & Motion Studio",
    short_name: "Debdip",
    description:
      "Full-Stack Engineer & Kinetic UI Architect — Case Studies, Tech Stacks, and Shipped Apps.",
    start_url: "/",
    display: "standalone",
    background_color: "#05070c",
    theme_color: "#05070c",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
