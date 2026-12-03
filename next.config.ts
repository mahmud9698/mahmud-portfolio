import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Dev server cuma terima localhost secara default (keselamatan).
  // Benarkan IP rangkaian rumah/office (192.168.x.x) supaya boleh test dari phone/link Network.
  // Ni untuk `npm run dev` SAHAJA — website live (Vercel) tak terjejas.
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
