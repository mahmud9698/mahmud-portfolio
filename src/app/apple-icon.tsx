import { ImageResponse } from "next/og";

// Icon used when someone does "Add to Home Screen" on iPhone/iPad.
// This file is generated as a PNG at build time (Apple doesn't support SVG for this icon).
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      // ImageResponse only supports flexbox & inline styles (not Tailwind)
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#7299a7",
        }}
      >
        {/* Same "M" as icon.svg, scaled up */}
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
