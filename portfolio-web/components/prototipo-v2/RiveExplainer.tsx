"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

import type { Locale } from "@/content/types";
import {
  V2_INTERACTION_COPY,
  V2_SCENARIO_VALUES,
} from "@/lib/prototipo-v2-interactions";
import { DossierIcon } from "./DossierIcon";
import { useV2ReducedMotion } from "./PrototypeV2Motion";

const RiveDashboardStage = dynamic(
  () => import("./RiveDashboardStage").then((mod) => mod.RiveDashboardStage),
  {
    ssr: false,
    loading: () => <div className="p2-rive-loading" role="status" aria-hidden="true" />,
  },
);

export function RiveExplainer({ locale }: { locale: Locale }) {
  const copy = V2_INTERACTION_COPY[locale].rive;
  const reducedMotion = useV2ReducedMotion();
  const [active, setActive] = useState(false);
  const [scenario, setScenario] = useState(0);

  return (
    <section className="p2-rive" aria-labelledby="p2-rive-title">
      <header className="p2-rive-head">
        <div>
          <p className="p2-rive-kicker p2-mono">{copy.kicker}</p>
          <h3 className="p2-rive-title" id="p2-rive-title">
            {copy.title}
          </h3>
        </div>
        <span className="p2-rive-mark p2-mono" aria-hidden="true">
          RIVE
        </span>
      </header>
      <p className="p2-rive-desc">{copy.description}</p>

      {reducedMotion ? (
        <div className="p2-rive-static">
          <p className="p2-label">{copy.staticTitle}</p>
          <dl className="p2-rive-static-grid">
            {copy.scenarios.map((name, index) => {
              const values = V2_SCENARIO_VALUES[index] ?? [];
              return (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>
                    {copy.labels.first} {values[0] ?? 0}% · {copy.labels.second}{" "}
                    {(values[1] ?? 0)}% · {copy.labels.third} {values[2] ?? 0}%
                  </dd>
                </div>
              );
            })}
          </dl>
          <p className="p2-rive-note p2-mono">{copy.sampleNote}</p>
        </div>
      ) : (
        <>
          <div className="p2-rive-controls">
            <span className="p2-label">{copy.scenarioLabel}</span>
            <div className="p2-rive-scenarios" role="group" aria-label={copy.scenarioLabel}>
              {copy.scenarios.map((name, index) => (
                <button
                  key={name}
                  type="button"
                  className={`p2-rive-scenario${scenario === index ? " is-active" : ""}`}
                  aria-pressed={scenario === index}
                  onClick={() => setScenario(index)}
                >
                  <span className="p2-mono">{String(index + 1).padStart(2, "0")}</span>
                  {name}
                </button>
              ))}
            </div>
          </div>

          {active ? (
            <div className="p2-rive-frame">
              <RiveDashboardStage locale={locale} scenario={scenario} />
              <p className="p2-rive-caption p2-mono" aria-live="polite">
                {copy.scenarios[scenario]} · {copy.sampleNote}
              </p>
            </div>
          ) : (
            <div className="p2-rive-pending">
              <div className="p2-rive-pending-icon" aria-hidden="true">
                <DossierIcon name="play" size={22} />
              </div>
              <div>
                <h4>{copy.pendingTitle}</h4>
                <p>{copy.pendingBody}</p>
              </div>
              <button
                type="button"
                className="p2-btn p2-btn--primary"
                onClick={() => setActive(true)}
              >
                <DossierIcon name="play" size={14} />
                {copy.load}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
