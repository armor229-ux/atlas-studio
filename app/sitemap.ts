import type { MetadataRoute } from "next";

const DEMOS = ["maison-table", "amara-cafe", "forma-estates", "azur-hotel", "bun-club", "fresh-press"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://atlas-studio-topaz.vercel.app/", changeFrequency: "monthly", priority: 1 },
    ...DEMOS.map((slug) => ({
      url: `https://atlas-studio-topaz.vercel.app/ATLAS-STUDIO-DEMO-WEBSITES/${slug}/index.html`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
