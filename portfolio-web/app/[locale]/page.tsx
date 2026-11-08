import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getSiteContent } from "@/content";
import { Welcome } from "@/components/sections/Welcome";
import { isLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? buildMetadata(locale, "welcome") : {};
}

export default async function WelcomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <Welcome site={getSiteContent(locale)} locale={locale} />;
}
