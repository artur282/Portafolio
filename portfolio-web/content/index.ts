import type { Locale, SiteContent } from "@/content/types";

import { de } from "@/content/site/de";
import { en } from "@/content/site/en";
import { es } from "@/content/site/es";

const SITES: Record<Locale, SiteContent> = { en, es, de };

export function getSiteContent(locale: Locale): SiteContent {
  return SITES[locale];
}

export { de, en, es };
