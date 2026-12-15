"use client";

import { useEffect, useRef, useState } from "react";

import type { AureaDemoCopy, DemoChildProps } from "@/components/demos/types";

type ImportState = "idle" | "importing" | "done";

const BOOKS = [
  {
    id: "quijote",
    title: "Don Quijote",
    author: "Cervantes",
    progress: 68,
    lines: [
      "En un lugar de la Mancha,",
      "de cuyo nombre no quiero acordarme,",
      "no ha mucho tiempo que vivía un hidalgo...",
    ],
  },
  {
    id: "principito",
    title: "El Principito",
    author: "Saint-Exupéry",
    progress: 100,
    lines: [
      "Una vez, cuando yo tenía seis años,",
      "vi una magnífica lámina en un libro",
      "llamado Historias vividas, sobre el bosque virgen.",
    ],
  },
  {
    id: "meditaciones",
    title: "Meditaciones",
    author: "Marco Aurelio",
    progress: 12,
    lines: [
      "Al amanecer, cuando te cueste levantarte,",
      "piensa que te levantas para hacer el trabajo",
      "de un ser humano.",
    ],
  },
];

const SPEEDS = ["1×", "1.25×", "1.5×", "2×"];

const VOICES = [
  { id: "es_ES-carlfm-x_low", title: "es_ES-carlfm-x_low", downloaded: true },
  { id: "es_MX-claude-medium", title: "es_MX-claude-medium", downloaded: false },
];

export function AureaDemo({ copy, action }: DemoChildProps<AureaDemoCopy>) {
  const [selectedBook, setSelectedBook] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [sleepIndex, setSleepIndex] = useState(0);
  const [importState, setImportState] = useState<ImportState>("idle");
  const [importProgress, setImportProgress] = useState(0);
  const [ocrEnabled, setOcrEnabled] = useState(true);
  const [voiceDownloaded, setVoiceDownloaded] = useState(false);
  const importProgressRef = useRef(0);

  const sleepLabels = [copy.sleepOff, copy.sleepTen, copy.sleepSentence];
  const book = BOOKS[selectedBook];
  const lineCount = book.lines.length;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      switch (action.type) {
        case "aurea-select-book":
          setSelectedBook(1);
          setSentenceIndex(0);
          break;
        case "aurea-play":
          setPlaying(true);
          break;
        case "aurea-import-start":
          importProgressRef.current = 0;
          setImportState("importing");
          setImportProgress(0);
          break;
        case "aurea-download-voice":
          setVoiceDownloaded(true);
          break;
        default:
          break;
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, [action]);

  useEffect(() => {
    if (!playing) {
      return;
    }
    const timer = window.setInterval(() => {
      setSentenceIndex((index) => (index + 1) % lineCount);
    }, 1400);
    return () => window.clearInterval(timer);
  }, [playing, lineCount]);

  useEffect(() => {
    if (importState !== "importing") {
      return;
    }
    const timer = window.setInterval(() => {
      importProgressRef.current = Math.min(100, importProgressRef.current + 11);
      const next = importProgressRef.current;
      setImportProgress(next);
      if (next >= 100) {
        window.clearInterval(timer);
        setImportState("done");
      }
    }, 220);
    return () => window.clearInterval(timer);
  }, [importState]);

  const speed = SPEEDS[speedIndex];

  const cycleSpeed = () => setSpeedIndex((index) => (index + 1) % SPEEDS.length);
  const cycleSleep = () => setSleepIndex((index) => (index + 1) % sleepLabels.length);

  const startImport = () => {
    importProgressRef.current = 0;
    setImportState("importing");
    setImportProgress(0);
  };

  const progress = Math.round(((sentenceIndex + 1) / lineCount) * 100);

  return (
    <div className="demo-mock aurea-mock">
      <div className="aurea-layout">
        <div className="demo-phone">
          <div className="demo-phone-notch" aria-hidden="true" />
          <header className="demo-phone-head">
            <strong>Áurea</strong>
            <span className="demo-offline-badge">{copy.offline}</span>
          </header>

          <section className="demo-phone-section" data-tour="aurea-library">
            <h4>{copy.library}</h4>
            <div className="demo-phone-books">
              {BOOKS.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className="demo-phone-book"
                  aria-pressed={selectedBook === index}
                  onClick={() => {
                    setSelectedBook(index);
                    setSentenceIndex(0);
                  }}
                >
                  <span>{item.title}</span>
                  <small>{item.author}</small>
                  <span className="demo-book-progress">
                    <span style={{ width: `${item.progress}%` }} />
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="demo-phone-section" data-tour="aurea-player">
            <header className="demo-panel-head">
              <h4>{copy.player}</h4>
              <span className="demo-status">{book.title}</span>
            </header>
            <ol className="demo-readalong" aria-live="polite">
              {book.lines.map((sentence, index) => (
                <li
                  key={sentence}
                  className={sentenceIndex === index ? "is-current" : undefined}
                >
                  {sentence}
                </li>
              ))}
            </ol>
            <div className="demo-progress" aria-hidden="true">
              <span style={{ width: `${progress}%` }} />
            </div>
            <div className="demo-player-controls">
              <button
                type="button"
                className="demo-button"
                aria-pressed={playing}
                onClick={() => setPlaying((current) => !current)}
              >
                {playing ? copy.pause : copy.play}
              </button>
              <button type="button" className="demo-button demo-button-ghost" onClick={cycleSpeed}>
                {copy.speed}: {speed}
              </button>
              <button type="button" className="demo-button demo-button-ghost" onClick={cycleSleep}>
                {copy.sleep}: {sleepLabels[sleepIndex]}
              </button>
            </div>
          </section>
        </div>

        <div className="aurea-side">
          <section className="demo-mock-panel" data-tour="aurea-import">
            <header className="demo-panel-head">
              <h4>{copy.importTitle}</h4>
            </header>
            <label className="demo-check">
              <input
                type="checkbox"
                checked={ocrEnabled}
                onChange={(event) => setOcrEnabled(event.target.checked)}
              />
              <span>{copy.importOcr}</span>
            </label>
            <div className="demo-actions-row">
              <button
                type="button"
                className="demo-button"
                onClick={startImport}
                disabled={importState === "importing"}
              >
                {copy.importBook}
              </button>
            </div>
            {importState !== "idle" ? (
              <div aria-live="polite">
                <div
                  className="demo-progress"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={importProgress}
                >
                  <span style={{ width: `${importProgress}%` }} />
                </div>
                <p className="demo-progress-label">
                  {importState === "done"
                    ? copy.importDone
                    : `OCR ${ocrEnabled ? "on" : "off"} · ${importProgress}%`}
                </p>
              </div>
            ) : null}
          </section>

          <section className="demo-mock-panel" data-tour="aurea-voices">
            <header className="demo-panel-head">
              <h4>{copy.voices}</h4>
            </header>
            <div className="demo-voice-list">
              {VOICES.map((voice, index) => {
                const isDownloaded = voice.downloaded || (index === 1 && voiceDownloaded);
                return (
                  <div key={voice.id} className="demo-voice-row">
                    <span>{voice.title}</span>
                    {isDownloaded ? (
                      <span className="demo-chip demo-chip-on">{copy.installed}</span>
                    ) : (
                      <button
                        type="button"
                        className="demo-button demo-button-ghost"
                        onClick={() => setVoiceDownloaded(true)}
                      >
                        {copy.download}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
