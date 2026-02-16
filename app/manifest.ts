import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BabyGlow",
    short_name: "BabyGlow",
    description: "Rotina e Agenda do Berçário 💖",
    start_url: "/",
    display: "standalone",
    background_color: "#FFF7FB",
    theme_color: "#F7B6D2",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
