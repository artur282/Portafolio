import Link from "next/link";

import { LOCALE_LABELS, LOCALES } from "@/lib/i18n";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6">
      <div className="card w-full max-w-lg">
        <p className="text-xs text-dim">
          <span className="text-accent">luis@dev:~$</span> cd /404
        </p>
        <h1 className="mt-3 text-lg text-accent">
          <span className="text-dim">## </span>not found
        </h1>
        <p className="mt-3 text-sm text-red-400">
          cd: no such section: 404
        </p>
        <p className="mt-2 text-xs leading-relaxed text-dim">
          That route exists in the URL bar, not in this terminal.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {LOCALES.map((locale) => (
            <Link
              key={locale}
              href={`/${locale}`}
              className="nav-button"
            >
              {LOCALE_LABELS[locale]}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
