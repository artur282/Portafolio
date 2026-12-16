import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";
import "./prototipo-v2.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces-normal.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/fraunces-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-fraunces-dossier",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: [{ path: "./fonts/space-grotesk.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-space-grotesk-dossier",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "./fonts/plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/plex-mono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-mono-dossier",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Luis Cruz — Backend & AI Engineer",
    template: "%s · Luis Cruz",
  },
  description:
    "Interactive portfolio of Luis Cruz, backend and AI engineer. Python, Rust, data systems and native applications, explained through architecture and product decisions.",
  authors: [{ name: "Luis Cruz" }],
  keywords: [
    "backend engineer",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Rust",
    "RAG",
    "hybrid search",
    "durable execution",
  ],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} ${spaceGrotesk.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
