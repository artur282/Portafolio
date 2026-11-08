import type { Locale, SiteContent, TerminalCopy } from "@/content/types";

import { de } from "@/content/site/de";
import { en } from "@/content/site/en";
import { es } from "@/content/site/es";
import { deTerminal } from "@/content/terminal/de";
import { enTerminal } from "@/content/terminal/en";
import { esTerminal } from "@/content/terminal/es";

const SITES: Record<Locale, SiteContent> = { en, es, de };
const TERMINALS: Record<Locale, TerminalCopy> = {
  en: enTerminal,
  es: esTerminal,
  de: deTerminal,
};

export function getSiteContent(locale: Locale): SiteContent {
  return SITES[locale];
}

export function getTerminalCopy(locale: Locale): TerminalCopy {
  return TERMINALS[locale];
}

export { de, en, es };
