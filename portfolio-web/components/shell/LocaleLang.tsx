"use client";

import { useEffect } from "react";

import type { Locale } from "@/content/types";

export function LocaleLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return null;
}
