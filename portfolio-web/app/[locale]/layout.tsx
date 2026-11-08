import { notFound } from "next/navigation";

import { getSiteContent } from "@/content";
import { AppShell } from "@/components/shell/AppShell";
import { LocaleLang } from "@/components/shell/LocaleLang";
import { LOCALES, isLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const site = getSiteContent(locale);

  return (
    <>
      <LocaleLang locale={locale} />
      <AppShell locale={locale} site={site}>
        {children}
      </AppShell>
    </>
  );
}
