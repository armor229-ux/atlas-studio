import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/inbox", "/api/"] },
    sitemap: "https://atlas-studio-topaz.vercel.app/sitemap.xml",
  };
}
