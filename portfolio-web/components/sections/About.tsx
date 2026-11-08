import { SectionShell } from "@/components/sections/SectionShell";
import type { SiteContent } from "@/content/types";

export function About({ site }: { site: SiteContent }) {
  const ui = site.ui.about;

  return (
    <SectionShell title="about" summary={site.sections.about.description}>
      <div className="max-w-3xl space-y-3">
        {site.profile.summary.map((paragraph) => (
          <p key={paragraph} className="text-sm leading-relaxed text-ink">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="card">
          <h3 className="text-sm text-accent">{ui.howIWork}</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {site.profile.workingStyle.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="text-accent">
                  &gt;
                </span>
                <span className="text-ink">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="card">
            <h3 className="text-sm text-accent">{ui.languages}</h3>
            <ul className="mt-3 space-y-1.5 text-sm">
              {site.profile.languages.map((language) => (
                <li
                  key={language.label}
                  className="flex items-baseline justify-between gap-3"
                >
                  <span className="text-ink">{language.label}</span>
                  <span className="text-xs text-dim">{language.level}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h3 className="text-sm text-accent">{ui.rightNow}</h3>
            <p className="mt-3 text-sm text-ink">{ui.rightNowBody}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 card">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-dim">
          <span className="text-accent">$</span> CURRENT_FOCUS.log
        </div>
        <h3 className="mt-2 text-sm text-accent">{ui.focus}</h3>
        <p className="mt-2 max-w-3xl text-xs leading-relaxed text-dim">
          {ui.focusBody}
        </p>
      </div>
    </SectionShell>
  );
}
