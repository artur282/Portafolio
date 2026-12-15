"use client";

import { useEffect, useRef, useState } from "react";

import type { DemoChildProps, StudioDemoCopy } from "@/components/demos/types";

type StudioStage = "idle" | "converting" | "done";
type ExportFormat = "bundle" | "m4b" | "mp3" | "opus";

const BOOKS = [
  { id: "quijote", title: "Don Quijote", author: "Miguel de Cervantes", format: "EPUB" },
  { id: "principito", title: "El Principito", author: "Antoine de Saint-Exupéry", format: "EPUB" },
  { id: "meditaciones", title: "Meditaciones", author: "Marco Aurelio", format: "PDF" },
];

const SENTENCES = [
  "En un lugar de la Mancha,",
  "de cuyo nombre no quiero acordarme,",
  "no ha mucho tiempo que vivía un hidalgo...",
];

export function AureaStudioDemo({ copy, action }: DemoChildProps<StudioDemoCopy>) {
  const [selectedBook, setSelectedBook] = useState(BOOKS[0].id);
  const [imported, setImported] = useState(false);
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const [ruleSaved, setRuleSaved] = useState(false);
  const [voice, setVoice] = useState("es_ES-carlfm-x_low");
  const [previewPlaying, setPreviewPlaying] = useState(false);
  const [stage, setStage] = useState<StudioStage>("idle");
  const [progress, setProgress] = useState(0);
  const [format, setFormat] = useState<ExportFormat>("bundle");
  const [exported, setExported] = useState(false);
  const progressRef = useRef(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      switch (action.type) {
        case "studio-import":
          setImported(true);
          setSelectedBook("quijote");
          break;
        case "studio-sentence-next":
          setSentenceIndex((index) => (index + 1) % SENTENCES.length);
          setRuleSaved(true);
          break;
        case "studio-convert":
          progressRef.current = 0;
          setStage("converting");
          setProgress(0);
          break;
        case "studio-export-bundle":
          setFormat("bundle");
          setExported(true);
          break;
        default:
          break;
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, [action]);

  useEffect(() => {
    if (stage !== "converting") {
      return;
    }
    const timer = window.setInterval(() => {
      progressRef.current = Math.min(100, progressRef.current + 9);
      const next = progressRef.current;
      setProgress(next);
      if (next >= 100) {
        window.clearInterval(timer);
        setStage("done");
      }
    }, 220);
    return () => window.clearInterval(timer);
  }, [stage]);

  const book = BOOKS.find((item) => item.id === selectedBook) ?? BOOKS[0];

  const handleConvert = () => {
    progressRef.current = 0;
    setStage("converting");
    setProgress(0);
    setExported(false);
  };

  return (
    <div className="demo-mock studio-mock">
      <div className="demo-two-col">
        <section className="demo-mock-panel" data-tour="studio-library">
          <header className="demo-panel-head">
            <h4>{copy.library}</h4>
            <button
              type="button"
              className="demo-button"
              onClick={() => {
                setImported(true);
                setSelectedBook("quijote");
              }}
            >
              {copy.importBook}
            </button>
          </header>
          <div className="demo-book-list">
            {BOOKS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="demo-book-card"
                aria-pressed={selectedBook === item.id}
                onClick={() => setSelectedBook(item.id)}
              >
                <span className="demo-book-title">{item.title}</span>
                <span className="demo-book-meta">
                  {item.author} · {item.format}
                </span>
              </button>
            ))}
          </div>
          <p className="demo-hint">{copy.importHint}</p>
          {imported ? (
            <p className="demo-ok" role="status">
              ✓ {book.title} · EPUB · 4 ch
            </p>
          ) : null}
        </section>

        <section className="demo-mock-panel" data-tour="studio-editor">
          <header className="demo-panel-head">
            <h4>{copy.editor}</h4>
            <span className="demo-status">{copy.chapterTitle}</span>
          </header>
          <p className="demo-book-current">{book.title}</p>
          <ol className="demo-sentence-list">
            {SENTENCES.map((sentence, index) => (
              <li key={sentence}>
                <button
                  type="button"
                  className="demo-sentence"
                  aria-current={sentenceIndex === index ? "true" : undefined}
                  onClick={() => setSentenceIndex(index)}
                >
                  {sentence}
                </button>
              </li>
            ))}
          </ol>
          <div className="demo-rule-row">
            <button
              type="button"
              className="demo-button demo-button-ghost"
              onClick={() => setRuleSaved(true)}
            >
              {copy.pronunciationAdd}
            </button>
            {ruleSaved ? <span className="demo-chip demo-chip-on">{copy.pronunciationRule}</span> : null}
          </div>
        </section>
      </div>

      <div className="demo-two-col">
        <section className="demo-mock-panel" data-tour="studio-voices">
          <header className="demo-panel-head">
            <h4>{copy.voices}</h4>
          </header>
          <label className="demo-field">
            <span>{copy.voiceLabel}</span>
            <select value={voice} onChange={(event) => setVoice(event.target.value)}>
              <option value="es_ES-carlfm-x_low">es_ES-carlfm-x_low</option>
              <option value="es_ES-davefx-medium">es_ES-davefx-medium</option>
              <option value="es_MX-claude-high">es_MX-claude-high</option>
            </select>
          </label>
          <div className="demo-actions-row">
            <button
              type="button"
              className="demo-button demo-button-ghost"
              onClick={() => setPreviewPlaying((current) => !current)}
            >
              {copy.previewVoice}
            </button>
            <button
              type="button"
              className="demo-button"
              onClick={handleConvert}
              disabled={stage === "converting"}
            >
              {stage === "converting" ? copy.converting : copy.convert}
            </button>
          </div>
          {previewPlaying ? (
            <p className="demo-wave" role="status">
              <span aria-hidden="true">▁▃▅▇▅▃▁</span> {copy.previewPlaying}
            </p>
          ) : null}
          {stage !== "idle" ? (
            <div className="demo-progress-wrap" aria-live="polite">
              <div
                className="demo-progress"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
              >
                <span style={{ width: `${progress}%` }} />
              </div>
              <p className="demo-progress-label">
                {stage === "done" ? copy.done : copy.converting} · {progress}% · {voice}
              </p>
            </div>
          ) : null}
        </section>

        <section className="demo-mock-panel" data-tour="studio-export">
          <header className="demo-panel-head">
            <h4>{copy.exportTitle}</h4>
          </header>
          <div className="demo-chip-row" role="group" aria-label={copy.exportTitle}>
            {(
              [
                ["bundle", "Aurea bundle"],
                ["m4b", "M4B"],
                ["mp3", "MP3"],
                ["opus", "Ogg/Opus"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className="demo-chip"
                aria-pressed={format === value}
                onClick={() => setFormat(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="demo-actions-row">
            <button
              type="button"
              className="demo-button"
              onClick={() => setExported(true)}
            >
              {copy.exportButton}
            </button>
          </div>
          {exported ? (
            <p className="demo-ok" role="status">
              {copy.exported} · {format}
            </p>
          ) : null}
        </section>
      </div>
    </div>
  );
}
