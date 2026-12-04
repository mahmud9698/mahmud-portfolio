import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // By default the dev server only accepts localhost (for security).
  // Allow home/office network IPs (192.168.x.x) so you can test from a phone / the Network link.
  // This is for `npm run dev` ONLY — the live website (Vercel) is unaffected.
  allowedDevOrigins: ["192.168.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
