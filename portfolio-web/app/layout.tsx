import type { Metadata } from "next";

import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Luis Cruz — Backend & AI Engineer",
    template: "%s · Luis Cruz",
  },
  description:
    "Backend and AI engineer. Python (FastAPI, PostgreSQL, Docker) and Rust. RAG, hybrid search, and systems that survive crashes.",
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
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
