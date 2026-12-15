"use client";

import { useEffect, useState } from "react";

import type { DemoChildProps, FinDemoCopy } from "@/components/demos/types";

type FinFilter = "all" | "subs" | "income";
type FinSync = "idle" | "conflict" | "resolved";
type FinImport = "idle" | "preview" | "done";

interface FinTransaction {
  id: string;
  date: string;
  merchant: string;
  amount: string;
  kind: "sub" | "income" | "expense";
}

const TRANSACTIONS: FinTransaction[] = [
  { id: "txn_018", date: "2026-11-02", merchant: "Netflix", amount: "-12.99 €", kind: "sub" },
  { id: "txn_021", date: "2026-11-03", merchant: "Spotify", amount: "-10.99 €", kind: "sub" },
  { id: "txn_027", date: "2026-11-05", merchant: "Gym", amount: "-29.99 €", kind: "sub" },
  { id: "txn_031", date: "2026-11-07", merchant: "Mercado", amount: "-34.20 €", kind: "expense" },
  { id: "txn_040", date: "2026-11-15", merchant: "Salary", amount: "+2,400.00 €", kind: "income" },
];

export function FinDemo({ copy, action }: DemoChildProps<FinDemoCopy>) {
  const [filter, setFilter] = useState<FinFilter>("all");
  const [sync, setSync] = useState<FinSync>("idle");
  const [importState, setImportState] = useState<FinImport>("idle");
  const [askOpen, setAskOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      switch (action.type) {
        case "fin-filter-subs":
          setFilter("subs");
          break;
        case "fin-sync-conflict":
          setSync("conflict");
          break;
        case "fin-import-show":
          setImportState("preview");
          break;
        case "fin-ask-show":
          setAskOpen(true);
          break;
        default:
          break;
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, [action]);

  const visible =
    filter === "all"
      ? TRANSACTIONS
      : TRANSACTIONS.filter((transaction) =>
          filter === "subs" ? transaction.kind === "sub" : transaction.kind === "income",
        );

  return (
    <div className="demo-mock fin-mock">
      <section className="demo-mock-panel" data-tour="fin-summary" aria-label={copy.transactions}>
        <div className="demo-metric-grid">
          <div className="demo-metric">
            <span>{copy.accounts}</span>
            <strong>3</strong>
          </div>
          <div className="demo-metric">
            <span>{copy.netWorth}</span>
            <strong>12,480.50 €</strong>
          </div>
          <div className="demo-metric">
            <span>{copy.subscriptions}</span>
            <strong>647.64 €</strong>
          </div>
        </div>
      </section>

      <section className="demo-mock-panel" data-tour="fin-moves">
        <header className="demo-panel-head">
          <h4>{copy.transactions}</h4>
          <div className="demo-chip-row" role="group" aria-label={copy.transactions}>
            {(
              [
                ["all", copy.filterAll],
                ["subs", copy.filterSubs],
                ["income", copy.filterIncome],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className="demo-chip"
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </header>
        <div className="demo-table-wrap">
          <table className="demo-table">
            <thead>
              <tr>
                <th scope="col">{copy.date}</th>
                <th scope="col">{copy.merchant}</th>
                <th scope="col">{copy.amount}</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((transaction) => (
                <tr key={transaction.id}>
                  <td>{transaction.date}</td>
                  <td>{transaction.merchant}</td>
                  <td className={transaction.kind === "income" ? "text-accent" : undefined}>
                    {transaction.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="demo-two-col">
        <section className="demo-mock-panel" data-tour="fin-sync">
          <header className="demo-panel-head">
            <h4>{copy.syncTitle}</h4>
            <span className="demo-status" data-tone={sync}>
              {sync === "idle"
                ? copy.syncIdle
                : sync === "conflict"
                  ? copy.syncConflict
                  : copy.syncResolved}
            </span>
          </header>
          <button
            type="button"
            className="demo-button"
            onClick={() => setSync(sync === "conflict" ? "resolved" : "conflict")}
          >
            {sync === "conflict" ? copy.resolveConflict : copy.syncNow}
          </button>
          <div className="demo-code-block">
            <p className="demo-code-title">{copy.changeLog}</p>
            <p>outbox · mutation_id=0c7f… · 2 changes</p>
            <p>server · seq 118 · cursor 42</p>
            {sync === "conflict" ? (
              <p className="demo-warning">{copy.conflictLine}</p>
            ) : sync === "resolved" ? (
              <p className="demo-ok">{copy.syncResolved}</p>
            ) : null}
          </div>
        </section>

        <section className="demo-mock-panel" data-tour="fin-import">
          <header className="demo-panel-head">
            <h4>{copy.importTitle}</h4>
          </header>
          {importState === "idle" ? (
            <button
              type="button"
              className="demo-button"
              onClick={() => setImportState("preview")}
            >
              {copy.importCsv}
            </button>
          ) : null}
          {importState === "preview" ? (
            <div className="demo-import-preview">
              <p className="demo-code-title">{copy.importPreview}</p>
              <div className="demo-mini-rows">
                <span>2026-11-18 · Mercado · -22.10 €</span>
                <span>2026-11-18 · Pharmacy · -14.35 €</span>
                <span className="demo-warning">
                  Netflix · -12.99 € · {copy.duplicateSkipped}
                </span>
              </div>
              <button
                type="button"
                className="demo-button"
                onClick={() => setImportState("done")}
              >
                {copy.confirmImport}
              </button>
            </div>
          ) : null}
          {importState === "done" ? (
            <div className="demo-import-preview">
              <p className="demo-ok">{copy.importDone}</p>
              <button
                type="button"
                className="demo-button demo-button-ghost"
                onClick={() => setImportState("preview")}
              >
                {copy.importCsv}
              </button>
            </div>
          ) : null}
        </section>
      </div>

      <section className="demo-mock-panel" data-tour="fin-ask">
        <header className="demo-panel-head">
          <h4>{copy.askTitle}</h4>
          <button
            type="button"
            className="demo-button"
            onClick={() => setAskOpen((current) => !current)}
          >
            {copy.askButton}
          </button>
        </header>
        <p className="demo-query">“{copy.askQuestion}”</p>
        {askOpen ? (
          <div className="demo-answer">
            <p>{copy.askAnswer}</p>
            <p className="demo-citation">{copy.citations}</p>
          </div>
        ) : null}
      </section>
    </div>
  );
}
