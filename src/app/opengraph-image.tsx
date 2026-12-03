import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/portfolio";

// Font Geist (sama macam website). ImageResponse perlukan fail .ttf, bukan font dari next/font.
// Mula baca sekali je masa module load. Kita simpan PROMISE (takde "await" kat sini):
// top-level await buat dev server (Turbopack) ingat fail ni takde default export.
const fontDir = join(process.cwd(), "src/assets/fonts");
const fontsPromise = Promise.all([
  readFile(join(fontDir, "Geist-400.ttf")),
  readFile(join(fontDir, "Geist-700.ttf")),
]);

// Gambar preview bila link portfolio di-share (LinkedIn, WhatsApp, X, Slack, Discord...).
// Next.js generate jadi PNG masa build & auto tambah <meta property="og:image">.
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 }; // saiz standard OG image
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
          background: "#0a0a0a",
          color: "#ededed",
          fontFamily: "Geist",
        }}
      >
        {/* Atas: logo "M" kecil */}
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 18,
            background: "#047857",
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

        {/* Tengah: nama, role, tagline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 48, color: "#10b981", marginTop: 8 }}>
            {profile.role}
          </div>
          <div style={{ fontSize: 30, color: "#a3a3a3", marginTop: 32, maxWidth: 900 }}>
            {profile.tagline}
          </div>
        </div>

        {/* Bawah: garisan emerald sebagai aksen */}
        <div style={{ width: 120, height: 6, borderRadius: 3, background: "#10b981" }} />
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
