import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getSiteContent } from "@/content";
import { Blog } from "@/components/sections/Blog";
import { isLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? buildMetadata(locale, "blog") : {};
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <Blog site={getSiteContent(locale)} />;
}
