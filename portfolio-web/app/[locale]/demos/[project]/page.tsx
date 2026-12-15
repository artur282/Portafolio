import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { InteractiveDemo } from "@/components/sections/InteractiveDemo";
import { getDemoExperience, getSiteContent } from "@/content";
import {
  LOCALES,
  OG_LOCALES,
  isLocale,
  localizePath,
  type Locale,
} from "@/lib/i18n";
import { publicPath } from "@/lib/paths";

const DEMO_IDS = getSiteContent("en").demos.map((demo) => demo.id);

const DEMO_NAMES: Record<string, string> = {
  fin: "Fin",
  "aurea-studio": "Aurea Studio",
  aurea: "Áurea",
  oxidezap: "OxideZap",
};

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    DEMO_IDS.map((project) => ({ locale, project })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; project: string }>;
}): Promise<Metadata> {
  const { locale, project } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const demo = getSiteContent(locale).demos.find((item) => item.id === project);
  if (!demo) {
    return {};
  }

  const copy = getDemoExperience(locale);
  const title = `${demo.name} — ${copy.interactiveDemo}`;
  const description = `${demo.pitch} ${demo.problem}`;
  const path = publicPath(localizePath(locale, `/demos/${project}`));

  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: Object.fromEntries(
        LOCALES.map((item) => [
          item,
          publicPath(localizePath(item, `/demos/${project}`)),
        ]),
      ),
    },
    openGraph: {
      type: "website",
      locale: OG_LOCALES[locale as Locale],
      siteName: getSiteContent(locale).profile.name,
      title,
      description,
      url: path,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function DemoProjectPage({
  params,
}: {
  params: Promise<{ locale: string; project: string }>;
}) {
  const { locale, project } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const site = getSiteContent(locale);
  const demo = site.demos.find((item) => item.id === project) ?? null;

  if (!demo || !DEMO_NAMES[project]) {
    notFound();
  }

  return (
    <InteractiveDemo
      site={site}
      demo={demo}
      experience={getDemoExperience(locale)}
      locale={locale}
    />
  );
}
