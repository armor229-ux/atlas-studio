import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Atlas Studio",
    short_name: "Atlas Studio",
    description:
      "Complete websites for restaurants, cafés, hotels and shops, in English, French and Arabic. Fès, Morocco.",
    start_url: "/",
    display: "standalone",
    background_color: "#e9e9e9",
    theme_color: "#272727",
    icons: [
      { src: "/assets/img/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/assets/img/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
