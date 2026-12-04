import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile, siteUrl } from "@/data/portfolio";
import { themeScript } from "@/lib/theme";
import BackToTop from "@/components/BackToTop";
import Background from "@/components/Background";
import "./globals.css";

// Fonts: Next.js downloads & self-hosts them (fast, no layout shift)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata: the browser tab title + the preview when the link is shared (LinkedIn, WhatsApp...)
const title = `${profile.name} | ${profile.role}`;

export const metadata: Metadata = {
  // metadataBase = the domain used for the preview image URL (og:image). Without it, Next.js guesses
  // the domain from Vercel — and that guess can be wrong (e.g. an old domain after a rename).
  metadataBase: new URL(siteUrl),
  title,
  description: profile.tagline,
  openGraph: {
    title,
    description: profile.tagline,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the script below changes data-theme before React loads,
    // so we tell React "that's fine, keep whatever the browser has"
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <Background />
        <BackToTop />
        {children}
      </body>
    </html>
  );
}
