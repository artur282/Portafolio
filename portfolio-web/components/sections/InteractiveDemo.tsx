"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { driver, type Driver } from "driver.js";
import "driver.js/dist/driver.css";

import { AureaDemo } from "@/components/demos/AureaDemo";
import { AureaStudioDemo } from "@/components/demos/AureaStudioDemo";
import { FinDemo } from "@/components/demos/FinDemo";
import { OxideZapDemo } from "@/components/demos/OxideZapDemo";
import type { DemoAction } from "@/components/demos/types";
import type {
  DemoExperienceCopy,
  Locale,
  ProjectDemo,
  SiteContent,
} from "@/content/types";
import { localizePath } from "@/lib/i18n";
import { publicPath } from "@/lib/paths";

interface InteractiveDemoProps {
  site: SiteContent;
  demo: ProjectDemo;
  experience: DemoExperienceCopy;
  locale: Locale;
}

export function InteractiveDemo({
  site,
  demo,
  experience,
  locale,
}: InteractiveDemoProps) {
  const [action, setAction] = useState<DemoAction>({ type: "", seq: 0 });
  const [runKey, setRunKey] = useState(0);
  const [hasToured, setHasToured] = useState(false);
  const driverRef = useRef<Driver | null>(null);

  const startTour = useCallback(() => {
    const steps = experience.tours[demo.id] ?? [];
    if (steps.length === 0) {
      return;
    }

    driverRef.current?.destroy();
    setHasToured(true);

    const tourDriver = driver({
      showProgress: true,
      progressText: experience.tour.progressText,
      nextBtnText: experience.tour.next,
      prevBtnText: experience.tour.previous,
      doneBtnText: experience.tour.done,
      closeBtnLabel: experience.tour.close,
      overlayColor: "#020604",
      overlayOpacity: 0.74,
      stagePadding: 8,
      stageRadius: 12,
      smoothScroll: true,
      allowClose: true,
      popoverClass: "portfolio-driver-popover",
      onHighlightStarted: (_element, step) => {
        const nextAction = step.data?.action;
        if (typeof nextAction === "string" && nextAction.length > 0) {
          setAction((previous) => ({
            type: nextAction,
            seq: previous.seq + 1,
          }));
        }
        window.setTimeout(() => {
          const current = driverRef.current;
          if (current?.isActive()) {
            current.refresh();
          }
        }, 140);
      },
      steps: steps.map((step) => ({
        element: step.element,
        data: step.action ? { action: step.action } : undefined,
        popover: {
          title: step.title,
          description: step.description,
          side: step.side,
          align: step.align,
        },
      })),
    });

    driverRef.current = tourDriver;
    tourDriver.drive();
  }, [demo.id, experience]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      startTour();
    }, 650);

    return () => {
      window.clearTimeout(timer);
      driverRef.current?.destroy();
      driverRef.current = null;
    };
  }, [startTour]);

  const resetDemo = () => {
    driverRef.current?.destroy();
    driverRef.current = null;
    setAction({ type: "", seq: 0 });
    setRunKey((current) => current + 1);
  };

  const renderDemo = () => {
    switch (demo.id) {
      case "fin":
        return <FinDemo copy={experience.fin} action={action} />;
      case "aurea-studio":
        return <AureaStudioDemo copy={experience.studio} action={action} />;
      case "aurea":
        return <AureaDemo copy={experience.aurea} action={action} />;
      case "oxidezap":
        return <OxideZapDemo copy={experience.oxidezap} action={action} />;
      default:
        return null;
    }
  };

  return (
    <article className="demo-page">
      <div className="demo-page-topbar">
        <Link href={localizePath(locale, "/demos")} className="demo-back-link">
          ← {experience.backToDemos}
        </Link>
        <span className="demo-status-pill">{demo.statusLabel}</span>
      </div>

      <header className="card demo-intro-card" data-tour="demo-intro">
        <p className="card-command">luis@dev:~$ demo --project {demo.id}</p>
        <p className="demo-kicker">{experience.interactiveDemo}</p>
        <h2>{demo.name}</h2>
        <p className="demo-pitch">{demo.pitch}</p>
        <p className="demo-problem">
          <strong>{site.ui.demos.problem}:</strong> {demo.problem}
        </p>
        <div className="demo-intro-actions">
          <button
            type="button"
            className="demo-button demo-button-primary"
            onClick={startTour}
          >
            {hasToured ? experience.restartTour : experience.startTour}
          </button>
          <button
            type="button"
            className="demo-button demo-button-ghost"
            onClick={resetDemo}
          >
            {experience.resetDemo}
          </button>
        </div>
        <p className="demo-sim-note">{experience.simulatedNote}</p>
      </header>

      <div className="demo-workspace-grid">
        <section
          className="card demo-app-frame"
          aria-label={`${demo.name} — ${experience.interactiveDemo}`}
        >
          <header className="demo-app-frame-head">
            <span className="demo-window-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="demo-app-file">
              {demo.id}.demo · {experience.interactiveDemo}
            </span>
          </header>
          <div key={runKey} className="demo-app-body">
            {renderDemo()}
          </div>
        </section>

        <aside className="demo-side">
          <section className="card demo-info-card" data-tour="demo-features">
            <h4>{site.ui.demos.features}</h4>
            <ul className="demo-feature-list">
              {demo.features.map((feature) => (
                <li key={feature.title}>
                  <strong>{feature.title}</strong>
                  <span>{feature.detail}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="card demo-info-card" data-tour="demo-stack">
            <h4>{site.ui.demos.stack}</h4>
            <ul className="demo-stack-list">
              {demo.stack.map((item) => (
                <li key={item.name}>
                  <strong>{item.name}</strong>
                  <span>
                    <em>{site.ui.demos.why}:</em> {item.why}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <footer className="card demo-links" data-tour="demo-links">
        <div className="demo-links-primary">
          <a
            href={demo.repoHref}
            target="_blank"
            rel="noreferrer"
            className="demo-link-button"
          >
            {site.ui.demos.repository} ↗
          </a>
          <a
            href={demo.releaseHref}
            target="_blank"
            rel="noreferrer"
            className="demo-link-button"
          >
            {site.ui.demos.latestRelease} ↗
          </a>
        </div>
        <Link href={localizePath(locale, "/demos")} className="demo-link-button">
          {experience.backToDemos}
        </Link>
      </footer>

      {demo.media.length > 0 ? (
        <details className="card demo-reference">
          <summary>{experience.referenceCaptures}</summary>
          <div className="demo-reference-grid">
            {demo.media.map((item) =>
              item.kind === "video" ? (
                <figure key={item.src} className="demo-reference-item">
                  <video
                    className="demo-reference-video"
                    controls
                    preload="none"
                    poster={publicPath(item.poster ?? item.src)}
                    aria-label={item.alt}
                  >
                    <source src={publicPath(item.src)} type="video/mp4" />
                  </video>
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ) : (
                <figure key={item.src} className="demo-reference-item">
                  <Image
                    src={publicPath(item.src)}
                    alt={item.alt}
                    width={item.width ?? 1000}
                    height={item.height ?? 660}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ),
            )}
          </div>
        </details>
      ) : null}
    </article>
  );
}
