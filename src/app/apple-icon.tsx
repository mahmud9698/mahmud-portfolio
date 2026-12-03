import { ImageResponse } from "next/og";

// Ikon bila orang "Add to Home Screen" kat iPhone/iPad.
// Fail ni di-generate jadi PNG masa build (Apple tak support SVG untuk ikon ni).
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      // ImageResponse cuma support flexbox & inline style (bukan Tailwind)
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#047857",
        }}
      >
        {/* "M" yang sama macam icon.svg, dibesarkan */}
        <svg width="120" height="120" viewBox="0 0 32 32">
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
    ),
    { ...size }
  );
}
