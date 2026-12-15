import type {
  DemoExperienceCopy,
  Locale,
  SiteContent,
  TerminalCopy,
} from "@/content/types";

import { deDemo } from "@/content/demo-experience/de";
import { enDemo } from "@/content/demo-experience/en";
import { esDemo } from "@/content/demo-experience/es";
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
const DEMO_EXPERIENCES: Record<Locale, DemoExperienceCopy> = {
  en: enDemo,
  es: esDemo,
  de: deDemo,
};

export function getSiteContent(locale: Locale): SiteContent {
  return SITES[locale];
}

export function getTerminalCopy(locale: Locale): TerminalCopy {
  return TERMINALS[locale];
}

export function getDemoExperience(locale: Locale): DemoExperienceCopy {
  return DEMO_EXPERIENCES[locale];
}

export { de, en, es };
