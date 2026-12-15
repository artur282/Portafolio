import type { Metadata } from "next";

import { getSiteContent } from "@/content";
import type { SectionId } from "@/content/types";
import { LOCALES, OG_LOCALES, localizePath, type Locale } from "@/lib/i18n";
import { SECTIONS } from "@/lib/sections";
import { publicPath } from "@/lib/paths";

export function buildMetadata(
  locale: Locale,
  sectionId: SectionId,
): Metadata {
  const site = getSiteContent(locale);
  const section = SECTIONS.find((item) => item.id === sectionId);

  if (!section) {
    throw new Error(`Unknown section: ${sectionId}`);
  }

  const copy = site.meta[sectionId];
  const path = publicPath(localizePath(locale, section.path));

  return {
    title: sectionId === "welcome" ? { absolute: copy.title } : copy.title,
    description: copy.description,
    alternates: {
      canonical: path,
      languages: Object.fromEntries(
        LOCALES.map((item) => [
          item,
          publicPath(localizePath(item, section.path)),
        ]),
      ),
    },
    openGraph: {
      type: "website",
      locale: OG_LOCALES[locale],
      siteName: site.profile.name,
      title: copy.title,
      description: copy.description,
      url: path,
    },
    twitter: {
      card: "summary",
      title: copy.title,
      description: copy.description,
    },
  };
}
