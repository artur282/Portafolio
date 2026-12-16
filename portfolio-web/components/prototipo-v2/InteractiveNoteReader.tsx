"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import NoteDe from "@/content/prototipo-v2/note-de.mdx";
import NoteEn from "@/content/prototipo-v2/note-en.mdx";
import NoteEs from "@/content/prototipo-v2/note-es.mdx";
import type { Locale } from "@/content/types";
import { V2_INTERACTION_COPY } from "@/lib/prototipo-v2-interactions";
import type { PrototypeV2Copy } from "@/lib/prototipo-v2-copy";
import { localizePath } from "@/lib/i18n";
import { publicPath } from "@/lib/paths";
import { DossierIcon } from "./DossierIcon";
import { useV2ReducedMotion } from "./PrototypeV2Motion";

export function InteractiveNoteReader({
  locale,
  title,
  summary,
  copy,
}: {
  locale: Locale;
  title: string;
  summary: string;
  copy: PrototypeV2Copy;
}) {
  const interaction = V2_INTERACTION_COPY[locale];
  const noteCopy = interaction.note;
  const reducedMotion = useV2ReducedMotion();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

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

  const noteBody =
    locale === "es" ? <NoteEs /> : locale === "en" ? <NoteEn /> : <NoteDe />;

  return (
    <>
      <article className="p2-note-card" data-p2-tour="note">
        <div className="p2-note-card-copy">
          <div className="p2-note-card-eyebrow">
            <span className="p2-note-card-badge p2-mono">{noteCopy.badge}</span>
            <span className="p2-note-card-time p2-mono">{noteCopy.readingTime}</span>
          </div>
          <h3 className="p2-note-card-title">{title}</h3>
          <p className="p2-note-card-summary">{summary}</p>
          <span className="p2-note-card-stack p2-mono">MDX · Motion · Rive</span>
        </div>
        <div className="p2-note-card-action">
          <button
            type="button"
            className="p2-btn p2-btn--primary"
            onClick={() => setOpen(true)}
          >
            {noteCopy.open} <DossierIcon name="arrowRight" size={15} />
          </button>
        </div>
      </article>

      <dialog
        ref={dialogRef}
        className="p2-note-dialog"
        aria-labelledby="p2-note-dialog-title"
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) setOpen(false);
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
                <h2 id="p2-note-dialog-title">{title}</h2>
                <p className="p2-note-dialog-summary">{summary}</p>
              </div>
              <button
                type="button"
                className="p2-note-close"
                aria-label={noteCopy.close}
                onClick={() => setOpen(false)}
                autoFocus
              >
                <DossierIcon name="close" size={18} />
              </button>
            </header>

            <div className="p2-mdx">{noteBody}</div>

            <footer className="p2-note-dialog-foot">
              <p>{noteCopy.simulationNote}</p>
              <div className="p2-note-dialog-links">
                <a
                  className="p2-text-link"
                  href="https://github.com/artur282/fin"
                  target="_blank"
                  rel="noreferrer"
                >
                  {noteCopy.sourceLabel}: GitHub <DossierIcon name="external" size={12} />
                </a>
                <a
                  className="p2-text-link"
                  href={publicPath(localizePath(locale, "/demos/fin"))}
                  target="_blank"
                  rel="noreferrer"
                >
                  {copy.projects.demo} <DossierIcon name="external" size={12} />
                </a>
              </div>
            </footer>
          </motion.div>
        ) : null}
      </dialog>
    </>
  );
}
