"use client";

import { motion } from "motion/react";
import { useState } from "react";

import type { Locale } from "@/content/types";
import { V2_INTERACTION_COPY } from "@/lib/prototipo-v2-interactions";
import { useV2ReducedMotion } from "./PrototypeV2Motion";

const STRATEGIES = ["lexical", "semantic", "hybrid"] as const;
type Strategy = (typeof STRATEGIES)[number];

const BAR_WIDTHS: number[][] = [
  [52, 48, 94],
  [44, 58, 89],
  [50, 64, 92],
];

export function HybridSearchLab({ locale }: { locale: Locale }) {
  const copy = V2_INTERACTION_COPY[locale].searchLab;
  const reducedMotion = useV2ReducedMotion();
  const [query, setQuery] = useState(0);
  const [strategy, setStrategy] = useState<Strategy>("hybrid");
  const results = copy.results[query] ?? copy.results[0];

  if (!results) return null;

  return (
    <section className="p2-interactive-lab p2-search-lab" aria-label={copy.title}>
      <header className="p2-lab-head">
        <p className="p2-kicker">{copy.kicker}</p>
        <h3 className="p2-lab-title">{copy.title}</h3>
        <p className="p2-lab-desc">{copy.description}</p>
      </header>

      <div className="p2-lab-group" role="group" aria-label={copy.queryLabel}>
        <span className="p2-lab-group-label p2-mono">{copy.queryLabel}</span>
        <div className="p2-lab-chips">
          {copy.queries.map((queryText, index) => (
            <button
              key={queryText}
              type="button"
              className={`p2-lab-chip${query === index ? " is-active" : ""}`}
              aria-pressed={query === index}
              onClick={() => setQuery(index)}
            >
              {queryText}
            </button>
          ))}
        </div>
      </div>

      <div className="p2-search-grid" role="group" aria-label={copy.strategyLabel}>
        {STRATEGIES.map((key, index) => {
          const selected = strategy === key;
          const width = BAR_WIDTHS[query]?.[index] ?? 50;
          return (
            <button
              key={key}
              type="button"
              className={`p2-search-card${selected ? " is-active" : ""}`}
              aria-pressed={selected}
              onClick={() => setStrategy(key)}
            >
              <span className="p2-search-card-label p2-mono">{copy.strategies[key]}</span>
              <span className="p2-search-meter" aria-hidden="true">
                <motion.span
                  initial={false}
                  animate={{ scaleX: width / 100 }}
                  transition={reducedMotion ? { duration: 0 } : { duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                />
              </span>
              <p className="p2-search-result">{results[key]}</p>
            </button>
          );
        })}
      </div>

      <p className="p2-lab-note">{copy.note}</p>
    </section>
  );
}
