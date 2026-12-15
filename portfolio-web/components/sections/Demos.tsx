import Image from "next/image";
import Link from "next/link";

import { SectionShell } from "@/components/sections/SectionShell";
import type {
  DemoExperienceCopy,
  Locale,
  ProjectDemo,
  SiteContent,
} from "@/content/types";
import { localizePath } from "@/lib/i18n";
import { publicPath } from "@/lib/paths";

function DemoPreview({ demo }: { demo: ProjectDemo }) {
  const preview =
    demo.media.find((item) => item.kind === "image") ??
    demo.media.find((item) => item.kind === "video" && item.poster);

  if (preview) {
    const src = preview.kind === "image" ? preview.src : (preview.poster ?? preview.src);
    return (
      <div className="demo-hub-preview">
        <Image
          src={publicPath(src)}
          alt={preview.alt}
          width={720}
          height={460}
          sizes="(max-width: 900px) 100vw, 320px"
        />
      </div>
    );
  }

  return (
    <div className="demo-hub-preview demo-hub-preview-placeholder" aria-hidden="true">
      <span>&gt; oxidezap --demo</span>
      <span>Rust + GPUI · WebKitGTK</span>
      <span>v0.1.8</span>
    </div>
  );
}

export function Demos({
  site,
  locale,
  experience,
}: {
  site: SiteContent;
  locale: Locale;
  experience: DemoExperienceCopy;
}) {
  const copy = site.ui.demos;

  return (
    <SectionShell title="demos" summary={site.sections.demos.description}>
      <p className="demo-note">{copy.note}</p>

      <nav className="demo-index" aria-label="Demos">
        {site.demos.map((demo) => (
          <Link
            key={demo.id}
            href={localizePath(locale, `/demos/${demo.id}`)}
            className="nav-button"
          >
            {demo.name}
          </Link>
        ))}
      </nav>

      <div className="demo-hub-grid">
        {site.demos.map((demo) => (
          <article
            key={demo.id}
            id={`demo-${demo.id}`}
            className="demo-hub-card card"
          >
            <DemoPreview demo={demo} />
            <div className="demo-hub-content">
              <header className="demo-header">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
                    luis@dev:~$ cd demos/{demo.id}
                  </p>
                  <h3 className="mt-1 text-lg text-ink">{demo.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-dim">
                    {demo.pitch}
                  </p>
                </div>
                <span className="status-badge status-badge--open">
                  {demo.statusLabel}
                </span>
              </header>

              <section className="demo-hub-section">
                <h4 className="demo-heading">{copy.problem}</h4>
                <p className="mt-1 text-sm leading-relaxed text-ink">
                  {demo.problem}
                </p>
              </section>

              <section className="demo-hub-section">
                <h4 className="demo-heading">{copy.features}</h4>
                <ul className="demo-hub-features">
                  {demo.features.map((feature) => (
                    <li key={feature.title}>
                      <span className="text-accent" aria-hidden="true">
                        &gt;
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-ink">
                          {feature.title}
                        </p>
                        <p className="text-xs leading-relaxed text-dim">
                          {feature.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="demo-hub-section">
                <h4 className="demo-heading">{copy.stack}</h4>
                <div className="demo-chip-row">
                  {demo.stack.map((item) => (
                    <span key={item.name} className="chip" title={item.why}>
                      {item.name}
                    </span>
                  ))}
                </div>
              </section>

              <footer className="demo-hub-footer">
                <Link
                  href={localizePath(locale, `/demos/${demo.id}`)}
                  className="demo-button demo-button-primary"
                >
                  {experience.openInteractive} →
                </Link>
                <div className="demo-hub-links">
                  <a
                    href={demo.repoHref}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline text-xs text-accent"
                  >
                    {copy.repository} ↗
                  </a>
                  <a
                    href={demo.releaseHref}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline text-xs text-accent"
                  >
                    {copy.latestRelease} ↗
                  </a>
                </div>
              </footer>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
