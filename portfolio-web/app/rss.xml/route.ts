import { es } from "@/content/site/es";
import { publicPath } from "@/lib/paths";

export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const home = new URL(publicPath("/"), siteUrl).toString();
  const published = "Wed, 16 Dec 2026 12:00:00 GMT";
  const items = es.posts
    .filter((post) => post.noteId)
    .map((post) => {
      const link = `${home}#note-${post.noteId}`;
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="false">${escapeXml(`p2-note-${post.noteId}`)}</guid>`,
        `      <pubDate>${published}</pubDate>`,
        `      <description>${escapeXml(post.summary)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    "  <channel>",
    "    <title>Luis Cruz — Notas técnicas</title>",
    `    <link>${escapeXml(home)}</link>`,
    "    <description>Notas interactivas sobre decisiones de arquitectura, datos e IA.</description>",
    "    <language>es</language>",
    `    <lastBuildDate>${published}</lastBuildDate>`,
    items,
    "  </channel>",
    "</rss>",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
