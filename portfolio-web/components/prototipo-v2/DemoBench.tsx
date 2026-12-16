"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

import type { Locale, SiteContent } from "@/content/types";
import { localizePath } from "@/lib/i18n";
import { publicPath } from "@/lib/paths";
import type { PrototypeV2Copy } from "@/lib/prototipo-v2-copy";
import { DossierIcon } from "./DossierIcon";
import { useV2ReducedMotion } from "./PrototypeV2Motion";

const EASE_OUT: [number, number, number, number] = [0.2, 0.7, 0.2, 1];

export function DemoBench({
  site,
  copy,
  locale,
}: {
  site: SiteContent;
  copy: PrototypeV2Copy;
  locale: Locale;
}) {
  const demos = site.demos;
  const [activeId, setActiveId] = useState(demos[0]?.id ?? "");
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const reducedMotion = useV2ReducedMotion();
  const active = demos.find((demo) => demo.id === activeId) ?? demos[0];

  if (!active) return null;

  const onlyPortraits =
    active.media.length > 0 &&
    active.media.every(
      (item) => item.kind === "image" && (item.height ?? 0) > (item.width ?? 0),
    );

  const selectTab = (index: number) => {
    const next = demos[index];
    if (!next) return;
    setActiveId(next.id);
    tabsRef.current[index]?.focus();
  };

  const handleTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectTab((index + 1) % demos.length);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      selectTab((index - 1 + demos.length) % demos.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectTab(demos.length - 1);
    }
  };

  return (
    <div className="p2-demo-bench">
      <div className="p2-demo-tabs" role="tablist" aria-label={copy.demos.tabsLabel}>
        {demos.map((demo, index) => {
          const selected = demo.id === active.id;
          return (
            <button
              key={demo.id}
              ref={(node) => {
                tabsRef.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`p2-demo-tab-${demo.id}`}
              aria-selected={selected}
              aria-controls={`p2-demo-panel-${demo.id}`}
              tabIndex={selected ? 0 : -1}
              className={`p2-demo-tab${selected ? " is-active" : ""}`}
              onClick={() => setActiveId(demo.id)}
              onKeyDown={(event) => handleTabKey(event, index)}
            >
              <span className="p2-demo-tab-top">
                <span className="p2-mono">{String(index + 1).padStart(2, "0")}</span>
                <DossierIcon name="arrowRight" size={14} />
              </span>
              <span className="p2-demo-tab-name">{demo.name}</span>
              <span className="p2-demo-tab-status">{demo.statusLabel}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active.id}
          className="p2-demo-panel"
          role="tabpanel"
          id={`p2-demo-panel-${active.id}`}
          aria-labelledby={`p2-demo-tab-${active.id}`}
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.3, ease: EASE_OUT }}
        >
        <header className="p2-demo-head">
          <div>
            <p className="p2-kicker">
              {copy.demos.kicker} · {active.statusLabel}
            </p>
            <h3 className="p2-demo-title">{active.name}</h3>
          </div>
          <span className="p2-demo-icon" aria-hidden="true">
            <DossierIcon name="demos" size={30} />
          </span>
        </header>
        <p className="p2-demo-pitch">{active.pitch}</p>

        <div className="p2-demo-grid">
          <div className="p2-demo-info">
            <section className="p2-demo-block">
              <h4 className="p2-label">{copy.demos.problem}</h4>
              <p className="p2-demo-text">{active.problem}</p>
            </section>

            <section className="p2-demo-block">
              <h4 className="p2-label">{copy.demos.features}</h4>
              <ol className="p2-demo-features">
                {active.features.map((feature, index) => (
                  <li
                    key={feature.title}
                    style={{ "--i": index } as CSSProperties}
                  >
                    <span className="p2-demo-feature-num p2-mono">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <strong>{feature.title}</strong>
                      <p>{feature.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="p2-demo-block">
              <h4 className="p2-label">{copy.demos.stackWhy}</h4>
              <dl className="p2-demo-stack">
                {active.stack.map((choice, index) => (
                  <div key={choice.name} style={{ "--i": index } as CSSProperties}>
                    <dt>{choice.name}</dt>
                    <dd>{choice.why}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <aside className="p2-demo-media">
            <h4 className="p2-label">{copy.demos.media}</h4>
            {active.media.length === 0 ? (
              <div className="p2-demo-nomedia">
                <DossierIcon name="demos" size={34} />
                <p>{copy.demos.noMedia}</p>
              </div>
            ) : (
              <div
                className={`p2-demo-gallery${
                  onlyPortraits ? " p2-demo-gallery--portraits" : ""
                }`}
              >
                {active.media.map((item) =>
                  item.kind === "video" ? (
                    <figure className="p2-demo-video" key={item.src}>
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        poster={item.poster ? publicPath(item.poster) : undefined}
                        src={publicPath(item.src)}
                        aria-label={item.alt}
                      />
                      <figcaption>{item.caption}</figcaption>
                    </figure>
                  ) : (
                    <figure
                      className={`p2-demo-shot${
                        (item.height ?? 0) > (item.width ?? 0) ? " is-portrait" : ""
                      }`}
                      key={item.src}
                    >
                      <div className="p2-demo-shot-frame">
                        <Image
                          src={publicPath(item.src)}
                          alt={item.alt}
                          width={item.width ?? 900}
                          height={item.height ?? 600}
                          sizes="(max-width: 900px) 90vw, 340px"
                        />
                      </div>
                      <figcaption>{item.caption}</figcaption>
                    </figure>
                  ),
                )}
              </div>
            )}

            <div className="p2-demo-links">
              <a
                className="p2-btn p2-btn--primary p2-btn--wide"
                href={publicPath(localizePath(locale, `/demos/${active.id}`))}
                target="_blank"
                rel="noreferrer"
                title={copy.demos.openDemo}
              >
                {copy.demos.openDemo} <DossierIcon name="external" size={16} />
              </a>
              <div className="p2-demo-link-row">
                <a
                  className="p2-text-link"
                  href={active.repoHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <DossierIcon name="repo" size={14} /> {copy.demos.repository}{" "}
                  <DossierIcon name="external" size={12} />
                </a>
                <a
                  className="p2-text-link"
                  href={active.releaseHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  {copy.demos.releases} <DossierIcon name="external" size={12} />
                </a>
              </div>
            </div>
          </aside>
        </div>
        </motion.div>
      </AnimatePresence>

      <p className="p2-section-note">{site.ui.demos.note}</p>
    </div>
  );
}
