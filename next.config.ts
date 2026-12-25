import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The sandbox preview gateway forwards traffic with its own Host header
  // (preview-chat-<id>.space-z.ai). Next dev blocks cross-origin dev assets
  // (HMR, fonts, static chunks) unless the origin is allow-listed here.
  allowedDevOrigins: ["**.space-z.ai", "127.0.0.1", "**.localhost"],
  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
