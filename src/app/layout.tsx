import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile, siteUrl } from "@/data/portfolio";
import { themeScript } from "@/lib/theme";
import BackToTop from "@/components/BackToTop";
import Background from "@/components/Background";
import "./globals.css";

// Font: Next.js download & host sendiri (laju, takde layout shift)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata: title kat tab browser + preview bila share link (LinkedIn, WhatsApp...)
const title = `${profile.name} | ${profile.role}`;

export const metadata: Metadata = {
  // metadataBase = domain untuk URL gambar preview (og:image). Tanpa ni, Next.js teka domain
  // dari Vercel — dan tekaan tu boleh salah (cth: domain lama lepas tukar nama).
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
    // suppressHydrationWarning: script di bawah ubah data-theme sebelum React load,
    // jadi kita bagitahu React "takpe, ikut apa yang ada dalam browser"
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
