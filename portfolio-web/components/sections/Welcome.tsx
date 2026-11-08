import Link from "next/link";

import { SectionShell } from "@/components/sections/SectionShell";
import { Typewriter } from "@/components/sections/Typewriter";
import type { Locale, SiteContent } from "@/content/types";
import { localizePath } from "@/lib/i18n";

export function Welcome({
  site,
  locale,
}: {
  site: SiteContent;
  locale: Locale;
}) {
  const ui = site.ui.welcome;

  return (
    <SectionShell
      title="welcome"
      summary={site.sections.welcome.description}
    >
      <div className="card p-5 sm:p-6">
        <p className="text-xs text-dim">$ whoami</p>
        <p className="mt-2 text-xl sm:text-2xl">
          <Typewriter text={site.profile.role} />
        </p>
        <p className="mt-4 max-w-2xl text-sm text-ink">
          {site.profile.summary[0]}
        </p>
        <p className="mt-2 max-w-2xl text-sm text-dim">
          {site.profile.summary[1]}
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="card">
          <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
            {ui.now}
          </p>
          <p className="mt-1 text-sm text-ink">{ui.building}</p>
          <p className="mt-1 text-xs text-dim">{ui.targetDate}</p>
        </div>
        <div className="card">
          <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
            {ui.basedIn}
          </p>
          <p className="mt-1 text-sm text-ink">{site.profile.location}</p>
          <p className="mt-1 text-xs text-dim">{ui.moving}</p>
        </div>
        <div className="card">
          <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
            {ui.focus}
          </p>
          <p className="mt-1 text-sm text-ink">{ui.focusValue}</p>
          <p className="mt-1 text-xs text-dim">{ui.measured}</p>
        </div>
      </div>

      <blockquote className="mt-5 max-w-2xl border-l-2 border-[rgba(34,197,94,0.4)] pl-3 text-xs italic leading-relaxed text-dim lg:hidden">
        “{site.profile.quote}”
      </blockquote>

      <div className="mt-6">
        <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
          {ui.suggestedPath}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {[
            { path: "/projects", label: "cd projects" },
            { path: "/experience", label: "cd experience" },
            { path: "/contact", label: "cd contact" },
          ].map((item) => (
            <Link
              key={item.path}
              href={localizePath(locale, item.path)}
              className="nav-button"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-dim">{ui.hint}</p>
    </SectionShell>
  );
}
