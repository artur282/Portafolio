"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import type { Locale } from "@/content/types";
import { V2_INTERACTION_COPY } from "@/lib/prototipo-v2-interactions";
import { DossierIcon } from "./DossierIcon";
import { useV2ReducedMotion } from "./PrototypeV2Motion";

export function BundlePipelineLab({ locale }: { locale: Locale }) {
  const copy = V2_INTERACTION_COPY[locale].pipelineLab;
  const reducedMotion = useV2ReducedMotion();
  const [stage, setStage] = useState(0);
  const active = copy.stages[stage] ?? copy.stages[0];
  if (!active) return null;
  const progress = ((stage + 1) / copy.stages.length) * 100;

  return (
    <section className="p2-interactive-lab p2-pipeline-lab" aria-label={copy.title}>
      <header className="p2-lab-head">
        <p className="p2-kicker">{copy.kicker}</p>
        <h3 className="p2-lab-title">{copy.title}</h3>
        <p className="p2-lab-desc">{copy.description}</p>
      </header>

      <div className="p2-pipeline-steps" role="tablist" aria-label={copy.stageLabel}>
        {copy.stages.map((item, index) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            aria-selected={stage === index}
            className={`p2-pipeline-step${stage === index ? " is-active" : ""}`}
            onClick={() => setStage(index)}
          >
            <span className="p2-mono">{String(index + 1).padStart(2, "0")}</span>
            <span>{item.name}</span>
          </button>
        ))}
      </div>

      <div className="p2-pipeline-progress" aria-hidden="true">
        <motion.span
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={stage}
          className="p2-pipeline-panel"
          role="tabpanel"
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <span className="p2-mono p2-pipeline-count">
            {String(stage + 1).padStart(2, "0")} / {String(copy.stages.length).padStart(2, "0")}
          </span>
          <h4>{active.name}</h4>
          <p>{active.detail}</p>
        </motion.div>
      </AnimatePresence>

      <div className="p2-pipeline-actions">
        <button
          type="button"
          className="p2-btn p2-btn--ghost p2-btn--small"
          disabled={stage === 0}
          onClick={() => setStage((current) => Math.max(0, current - 1))}
        >
          <DossierIcon name="arrowLeft" size={14} /> {copy.previous}
        </button>
        <button
          type="button"
          className="p2-btn p2-btn--primary p2-btn--small"
          disabled={stage === copy.stages.length - 1}
          onClick={() => setStage((current) => Math.min(copy.stages.length - 1, current + 1))}
        >
          {copy.next} <DossierIcon name="arrowRight" size={14} />
        </button>
      </div>

      <p className="p2-lab-note">{copy.note}</p>
    </section>
  );
}
