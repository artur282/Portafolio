import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getSiteContent } from "@/content";
import { Experience } from "@/components/sections/Experience";
import { isLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? buildMetadata(locale, "experience") : {};
}

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <Experience site={getSiteContent(locale)} />;
}
