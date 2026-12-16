"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import AriaAudiobooksDe from "@/content/prototipo-v2/aurea-audiobooks-de.mdx";
import AriaAudiobooksEn from "@/content/prototipo-v2/aurea-audiobooks-en.mdx";
import AriaAudiobooksEs from "@/content/prototipo-v2/aurea-audiobooks-es.mdx";
import FinHybridSearchDe from "@/content/prototipo-v2/fin-hybrid-search-de.mdx";
import FinHybridSearchEn from "@/content/prototipo-v2/fin-hybrid-search-en.mdx";
import FinHybridSearchEs from "@/content/prototipo-v2/fin-hybrid-search-es.mdx";
import FinSyncDe from "@/content/prototipo-v2/fin-sync-de.mdx";
import FinSyncEn from "@/content/prototipo-v2/fin-sync-en.mdx";
import FinSyncEs from "@/content/prototipo-v2/fin-sync-es.mdx";
import type { Locale, NoteId } from "@/content/types";
import { V2_INTERACTION_COPY } from "@/lib/prototipo-v2-interactions";
import { PROTOTYPE_V2_COPY } from "@/lib/prototipo-v2-copy";
import { CopyButton } from "./CopyButton";
import { DossierIcon } from "./DossierIcon";
import { useV2ReducedMotion } from "./PrototypeV2Motion";

const SOURCE_HREFS: Record<NoteId, string> = {
  "fin-sync": "https://github.com/artur282/fin",
  "fin-hybrid-search": "https://github.com/artur282/fin",
  "aurea-audiobooks": "https://github.com/artur282/aurea-studio",
};

function renderNote(noteId: NoteId, locale: Locale) {
  if (noteId === "fin-sync") {
    return locale === "es" ? <FinSyncEs /> : locale === "en" ? <FinSyncEn /> : <FinSyncDe />;
  }
  if (noteId === "fin-hybrid-search") {
    return locale === "es" ? (
      <FinHybridSearchEs />
    ) : locale === "en" ? (
      <FinHybridSearchEn />
    ) : (
      <FinHybridSearchDe />
    );
  }
  return locale === "es" ? (
    <AriaAudiobooksEs />
  ) : locale === "en" ? (
    <AriaAudiobooksEn />
  ) : (
    <AriaAudiobooksDe />
  );
}

export function InteractiveNoteReader({
  locale,
  noteId,
  title,
  summary,
  date,
  stackLabel,
}: {
  locale: Locale;
  noteId: NoteId;
  title: string;
  summary: string;
  date: string;
  stackLabel: string;
}) {
  const interaction = V2_INTERACTION_COPY[locale];
  const noteCopy = interaction.note;
  const blogCopy = PROTOTYPE_V2_COPY[locale].blog;
  const reducedMotion = useV2ReducedMotion();
  const [open, setOpen] = useState(false);
  const noteHash = `#note-${noteId}`;
  const titleId = `p2-note-dialog-title-${noteId}`;
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const shareUrl =
    typeof window === "undefined"
      ? ""
      : `${window.location.origin}${window.location.pathname}${window.location.search}${noteHash}`;

  const openNote = () => {
    setOpen(true);
    if (window.location.hash !== noteHash) {
      window.history.replaceState(null, "", noteHash);
    }
  };

  const closeNote = () => {
    setOpen(false);
    if (window.location.hash === noteHash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === noteHash) setOpen(true);
    };
    const timer = window.setTimeout(syncFromHash, 0);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [noteHash]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => setOpen(false);
    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("cancel", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("cancel", handleClose);
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const noteBody = renderNote(noteId, locale);

  return (
    <>
      <article className="p2-note-card" id={`note-${noteId}`} data-p2-tour="note">
        <div className="p2-note-card-copy">
          <div className="p2-note-card-eyebrow">
            <span className="p2-note-card-badge p2-mono">{noteCopy.badge}</span>
            <span className="p2-note-card-time p2-mono">{date} · {noteCopy.readingTime}</span>
          </div>
          <h3 className="p2-note-card-title">{title}</h3>
          <p className="p2-note-card-summary">{summary}</p>
          <span className="p2-note-card-stack p2-mono">{stackLabel}</span>
        </div>
        <div className="p2-note-card-action">
          <button
            type="button"
            className="p2-btn p2-btn--primary"
            onClick={openNote}
          >
            {noteCopy.open} <DossierIcon name="arrowRight" size={15} />
          </button>
        </div>
      </article>

      <dialog
        ref={dialogRef}
        className="p2-note-dialog"
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault();
          closeNote();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeNote();
        }}
      >
        {open ? (
          <motion.div
            className="p2-note-dialog-panel"
            initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }
            }
          >
            <header className="p2-note-dialog-head">
              <div>
                <p className="p2-kicker">
                  {noteCopy.badge} · {noteCopy.readingTime}
                </p>
                <h2 id={titleId}>{title}</h2>
                <p className="p2-note-dialog-summary">{summary}</p>
              </div>
              <button
                type="button"
                className="p2-note-close"
                aria-label={noteCopy.close}
                onClick={closeNote}
                autoFocus
              >
                <DossierIcon name="close" size={18} />
              </button>
            </header>

            <div className="p2-mdx">{noteBody}</div>

            <footer className="p2-note-dialog-foot">
              <p>{noteCopy.simulationNote}</p>
              <div className="p2-note-dialog-links">
                <CopyButton
                  value={shareUrl}
                  idleLabel={blogCopy.copyLink}
                  copiedLabel={blogCopy.linkCopied}
                  failedLabel={blogCopy.copyFailed}
                  className="p2-copy-btn"
                />
                <a
                  className="p2-text-link"
                  href={SOURCE_HREFS[noteId]}
                  target="_blank"
                  rel="noreferrer"
                >
                  {noteCopy.sourceLabel}: GitHub <DossierIcon name="external" size={12} />
                </a>
              </div>
            </footer>
          </motion.div>
        ) : null}
      </dialog>
    </>
  );
}
