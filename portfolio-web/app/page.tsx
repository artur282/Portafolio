"use client";

import Link from "next/link";
import { useEffect } from "react";

import { DEFAULT_LOCALE } from "@/lib/i18n";
import { BASE_PATH } from "@/lib/paths";

export default function RootPage() {
  useEffect(() => {
    window.location.replace(`${BASE_PATH}/${DEFAULT_LOCALE}/`);
  }, []);

  return (
    <main className="grid min-h-dvh place-items-center px-6">
      <div className="card w-full max-w-md text-center">
        <p className="text-xs text-dim">luis@dev:~$ cd /{DEFAULT_LOCALE}</p>
        <p className="mt-3 text-sm">
          <Link href={`/${DEFAULT_LOCALE}/`} className="link-underline text-accent">
            /{DEFAULT_LOCALE} →
          </Link>
        </p>
      </div>
    </main>
  );
}
