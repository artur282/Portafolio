import type { MetadataRoute } from "next";

import { getSiteContent } from "@/content";
import { LOCALES, localizePath } from "@/lib/i18n";
import { publicPath } from "@/lib/paths";
import { SECTIONS } from "@/lib/sections";

export const dynamic = "force-static";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const DEMO_PATHS = getSiteContent("en").demos.map(
  (demo) => `/demos/${demo.id}`,
);

function alternateLanguages(path: string) {
  return Object.fromEntries(
    LOCALES.map((item) => [
      item,
      new URL(publicPath(localizePath(item, path)), baseUrl).toString(),
    ]),
  );
}

export default function sitemap(): MetadataRoute.Sitemap {
  const sections = LOCALES.flatMap((locale) =>
    SECTIONS.map((section) => ({
      url: new URL(
        publicPath(localizePath(locale, section.path)),
        baseUrl,
      ).toString(),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: section.id === "welcome" ? 1 : 0.8,
      alternates: {
        languages: alternateLanguages(section.path),
      },
    })),
  );

  const demos = LOCALES.flatMap((locale) =>
    DEMO_PATHS.map((path) => ({
      url: new URL(publicPath(localizePath(locale, path)), baseUrl).toString(),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: alternateLanguages(path),
      },
    })),
  );

  return [...sections, ...demos];
}
