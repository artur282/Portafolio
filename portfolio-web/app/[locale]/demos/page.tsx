import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getDemoExperience, getSiteContent } from "@/content";
import { Demos } from "@/components/sections/Demos";
import { isLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? buildMetadata(locale, "demos") : {};
}

export default async function DemosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <Demos
      site={getSiteContent(locale)}
      locale={locale}
      experience={getDemoExperience(locale)}
    />
  );
}
