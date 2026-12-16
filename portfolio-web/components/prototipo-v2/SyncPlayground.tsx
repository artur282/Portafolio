"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import type { Locale } from "@/content/types";
import { V2_INTERACTION_COPY } from "@/lib/prototipo-v2-interactions";
import { DossierIcon } from "./DossierIcon";
import { useV2ReducedMotion } from "./PrototypeV2Motion";

export function SyncPlayground({ locale }: { locale: Locale }) {
  const copy = V2_INTERACTION_COPY[locale].syncLab;
  const reducedMotion = useV2ReducedMotion();
  const [step, setStep] = useState(0);
  const [resolution, setResolution] = useState<"server" | "local" | null>(null);
  const scenario = copy.scenario[step] ?? copy.scenario[0];
  const activeStep = copy.steps[step] ?? copy.steps[0];
  const transition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.26, ease: [0.2, 0.7, 0.2, 1] as [number, number, number, number] };

  const selectStep = (next: number) => {
    setStep(next);
    setResolution(null);
  };

  return (
    <section className="p2-sync" aria-labelledby="p2-sync-title">
      <header className="p2-sync-head">
        <p className="p2-rive-kicker p2-mono">{copy.kicker}</p>
        <h3 id="p2-sync-title" className="p2-sync-title">
          {copy.title}
        </h3>
        <p className="p2-sync-desc">{copy.description}</p>
      </header>

      <div className="p2-sync-step-tabs" role="group" aria-label={copy.kicker}>
        {copy.steps.map((item, index) => (
          <button
            key={item.title}
            type="button"
            className={`p2-sync-step-tab${step === index ? " is-active" : ""}`}
            aria-pressed={step === index}
            onClick={() => selectStep(index)}
          >
            <span className="p2-sync-step-num p2-mono">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{item.title.replace(/^\d+\s*·\s*/, "")}</span>
          </button>
        ))}
      </div>

      <div className="p2-sync-scene">
        <div className="p2-sync-panels">
          <div className="p2-sync-panel">
            <span className="p2-label">{copy.panelA}</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={`a-${step}`}
                className="p2-sync-panel-text p2-sync-panel-text--a"
                initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: 8 }}
                transition={transition}
              >
                {scenario?.a}
              </motion.p>
            </AnimatePresence>
            <span className="p2-sync-panel-arrow" aria-hidden="true">
              <DossierIcon name="arrowRight" size={14} />
            </span>
          </div>

          <div className="p2-sync-panel p2-sync-panel--server">
            <span className="p2-label">{copy.panelServer}</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={`s-${step}`}
                className="p2-sync-panel-text p2-sync-panel-text--server"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={transition}
              >
                {scenario?.server}
              </motion.p>
            </AnimatePresence>
            {step === 1 ? (
              <motion.span
                className="p2-sync-badge"
                initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={transition}
              >
                <DossierIcon name="check" size={13} /> {copy.duplicateBadge}
              </motion.span>
            ) : null}
            <span className="p2-sync-panel-arrow" aria-hidden="true">
              <DossierIcon name="arrowRight" size={14} />
            </span>
          </div>

          <div className="p2-sync-panel">
            <span className="p2-label">{copy.panelB}</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={`b-${step}`}
                className="p2-sync-panel-text p2-sync-panel-text--b"
                initial={reducedMotion ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: -8 }}
                transition={transition}
              >
                {scenario?.b}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div className="p2-sync-copy">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`copy-${step}`}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={transition}
            >
              <h4 className="p2-sync-step-title">{activeStep?.title}</h4>
              <p>{activeStep?.detail}</p>
            </motion.div>
          </AnimatePresence>

          {step === 2 ? (
            <div className="p2-sync-conflict">
              <p className="p2-label">{copy.conflictTitle}</p>
              <div className="p2-sync-values">
                <span>{copy.conflictServer}</span>
                <span>{copy.conflictLocal}</span>
              </div>
              {resolution ? (
                <motion.p
                  className="p2-sync-resolved"
                  role="status"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={transition}
                >
                  <DossierIcon name="check" size={14} />{" "}
                  {resolution === "server" ? copy.resolvedServer : copy.resolvedLocal}
                </motion.p>
              ) : (
                <div className="p2-sync-conflict-actions">
                  <button
                    type="button"
                    className="p2-btn p2-btn--ghost p2-btn--small"
                    onClick={() => setResolution("server")}
                  >
                    {copy.chooseServer}
                  </button>
                  <button
                    type="button"
                    className="p2-btn p2-btn--primary p2-btn--small"
                    onClick={() => setResolution("local")}
                  >
                    {copy.chooseLocal} <DossierIcon name="arrowRight" size={14} />
                  </button>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>

      <p className="p2-rive-note p2-mono">{copy.simulationNote}</p>
    </section>
  );
}
