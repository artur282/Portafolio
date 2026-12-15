import Image from "next/image";

import { SectionShell } from "@/components/sections/SectionShell";
import type { DemoMedia, ProjectDemo, SiteContent } from "@/content/types";
import { publicPath } from "@/lib/paths";

function Media({ media }: { media: DemoMedia }) {
  if (media.kind === "video") {
    return (
      <figure className="demo-media-card demo-media-card--video">
        <video
          className="demo-video"
          controls
          playsInline
          preload="metadata"
          poster={media.poster ? publicPath(media.poster) : undefined}
          aria-label={media.alt}
        >
          <source src={publicPath(media.src)} type="video/mp4" />
          {media.alt}
        </video>
        <figcaption>{media.caption}</figcaption>
      </figure>
    );
  }

  return (
    <figure className="demo-media-card">
      <div className="demo-media-image-wrap">
        <Image
          src={publicPath(media.src)}
          alt={media.alt}
          width={media.width ?? 1200}
          height={media.height ?? 800}
          sizes="(max-width: 1024px) 100vw, 420px"
          className="demo-media-image"
        />
      </div>
      <figcaption>{media.caption}</figcaption>
    </figure>
  );
}

function Walkthrough({ demo, label }: { demo: ProjectDemo; label: string }) {
  return (
    <div className="demo-walkthrough" aria-label={label}>
      <div className="demo-walkthrough-window">
        <div className="demo-walkthrough-bar">
          <span className="chrome-dot bg-mac-red" aria-hidden="true" />
          <span className="chrome-dot bg-mac-yellow" aria-hidden="true" />
          <span className="chrome-dot bg-mac-green" aria-hidden="true" />
          <span className="ml-2 text-[10px] text-dim">{demo.name}</span>
          <span className="ml-auto text-[10px] text-dim">{demo.statusLabel}</span>
        </div>
        <div className="demo-walkthrough-body">
          <div className="demo-walkthrough-rail" aria-hidden="true">
            <div className="demo-walkthrough-avatar">
              <Image
                src={publicPath("/demos/oxidezap.png")}
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 rounded"
              />
              <span className="demo-walkthrough-badge">3</span>
            </div>
            <div className="demo-walkthrough-avatar demo-walkthrough-avatar--muted">
              <span>2</span>
            </div>
            <div className="demo-walkthrough-avatar demo-walkthrough-avatar--muted">
              <span>1</span>
            </div>
            <div className="demo-walkthrough-add">+</div>
          </div>
          <div className="demo-walkthrough-main">
            <div className="demo-walkthrough-head">
              <span className="status-dot" aria-hidden="true" />
              <span>WebKitGTK</span>
              <span className="ml-auto">X11 / XWayland</span>
            </div>
            <div className="demo-walkthrough-chat" aria-hidden="true">
              <p className="demo-walkthrough-bubble">WhatsApp Web</p>
              <p className="demo-walkthrough-bubble demo-walkthrough-bubble--right">
                Rust + GPUI
              </p>
              <p className="demo-walkthrough-bubble">v0.1.8</p>
            </div>
            <div className="demo-walkthrough-pills">
              {demo.features.map((feature) => (
                <span key={feature.title} className="chip">
                  {feature.title}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Demos({ site }: { site: SiteContent }) {
  const copy = site.ui.demos;

  return (
    <SectionShell title="demos" summary={site.sections.demos.description}>
      <p className="demo-note">{copy.note}</p>

      <nav className="demo-index" aria-label="Demos">
        {site.demos.map((demo) => (
          <a key={demo.id} href={`#demo-${demo.id}`} className="nav-button">
            {demo.name}
          </a>
        ))}
      </nav>

      <div className="mt-6 space-y-6">
        {site.demos.map((demo) => (
          <article
            key={demo.id}
            id={`demo-${demo.id}`}
            className="demo-panel card"
            data-project={demo.id}
          >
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

            <div className="demo-grid">
              <div className="demo-copy">
                <section>
                  <h4 className="demo-heading">{copy.problem}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-ink">
                    {demo.problem}
                  </p>
                </section>

                <section>
                  <h4 className="demo-heading">{copy.approach}</h4>
                  <ul className="mt-2 space-y-2">
                    {demo.features.map((feature) => (
                      <li key={feature.title} className="demo-feature">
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
              </div>

              <div className="demo-media">
                <h4 className="demo-heading">
                  {demo.media.length > 0 ? copy.media : copy.walkthrough}
                </h4>
                {demo.media.length > 0 ? (
                  <div className="demo-media-grid">
                    {demo.media.map((media) => (
                      <Media key={`${media.kind}-${media.src}`} media={media} />
                    ))}
                  </div>
                ) : (
                  <Walkthrough demo={demo} label={copy.walkthrough} />
                )}
              </div>
            </div>

            <section className="demo-stack-section">
              <h4 className="demo-heading">{copy.stack}</h4>
              <dl className="demo-stack-grid">
                {demo.stack.map((item) => (
                  <div key={item.name} className="demo-stack-card">
                    <dt>{item.name}</dt>
                    <dd>
                      <span className="text-dim">{copy.why}: </span>
                      {item.why}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <footer className="demo-links">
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
            </footer>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
