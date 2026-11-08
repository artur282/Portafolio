import { SectionShell } from "@/components/sections/SectionShell";
import type { SiteContent } from "@/content/types";

export function Experience({ site }: { site: SiteContent }) {
  return (
    <SectionShell
      title="experience"
      summary={site.sections.experience.description}
    >
      <ol className="timeline max-w-3xl">
        {site.experience.map((item) => (
          <li
            key={`${item.id}-${item.period}`}
            className="timeline-item"
            data-current={item.current}
          >
            <p className="text-[11px] uppercase tracking-[0.14em] text-dim">
              {item.period} · {item.location}
            </p>
            <h3 className="mt-1 text-sm text-accent">{item.role}</h3>
            <p className="text-sm text-ink">{item.company}</p>
            <ul className="mt-2 space-y-1.5">
              {item.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2 text-xs leading-relaxed">
                  <span aria-hidden="true" className="text-accent">
                    -
                  </span>
                  <span className="text-dim">{bullet}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <p className="mt-6 text-xs text-dim">{site.ui.experience.note}</p>
    </SectionShell>
  );
}
