import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/portfolio";

// Geist font (same as the website). ImageResponse needs .ttf files, not fonts from next/font.
// Start reading them just once, when the module loads. We store the PROMISE (no "await" here):
// a top-level await makes the dev server (Turbopack) think this file has no default export.
const fontDir = join(process.cwd(), "src/assets/fonts");
const fontsPromise = Promise.all([
  readFile(join(fontDir, "Geist-400.ttf")),
  readFile(join(fontDir, "Geist-700.ttf")),
]);

// Preview image shown when the portfolio link is shared (LinkedIn, WhatsApp, X, Slack, Discord...).
// Next.js generates it as a PNG at build time & automatically adds <meta property="og:image">.
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 }; // standard OG image size
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [geistRegular, geistBold] = await fontsPromise;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#080b0d",
          color: "#e6ecef",
          fontFamily: "Geist",
        }}
      >
        {/* Top: small "M" logo */}
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 18,
            background: "#7299a7",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="48" height="48" viewBox="0 0 32 32">
            <path
              d="M9 23V10l7 8 7-8v13"
              fill="none"
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Middle: name, role, tagline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 48, color: "#7299a7", marginTop: 8 }}>
            {profile.role}
          </div>
          <div style={{ fontSize: 30, color: "#98a6ac", marginTop: 32, maxWidth: 900 }}>
            {profile.tagline}
          </div>
        </div>

        {/* Bottom: a short accent-coloured line as decoration */}
        <div style={{ width: 120, height: 6, borderRadius: 3, background: "#7299a7" }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: geistRegular, weight: 400, style: "normal" },
        { name: "Geist", data: geistBold, weight: 700, style: "normal" },
      ],
    }
  );
}
