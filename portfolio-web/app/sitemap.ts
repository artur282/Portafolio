import type { MetadataRoute } from "next";

import { LOCALES, localizePath } from "@/lib/i18n";
import { SECTIONS } from "@/lib/sections";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((locale) =>
    SECTIONS.map((section) => ({
      url: new URL(localizePath(locale, section.path), baseUrl).toString(),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: section.id === "welcome" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((item) => [
            item,
            new URL(localizePath(item, section.path), baseUrl).toString(),
          ]),
        ),
      },
    })),
  );
}
