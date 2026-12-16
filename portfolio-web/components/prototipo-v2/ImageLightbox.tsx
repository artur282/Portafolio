"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { publicPath } from "@/lib/paths";
import { DossierIcon } from "./DossierIcon";
import { useV2ReducedMotion } from "./PrototypeV2Motion";

export function ExpandableImage({
  src,
  alt,
  width,
  height,
  caption,
  meta,
  sizes,
  portrait = false,
  className,
  figureClassName,
  labels,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  meta?: string;
  sizes: string;
  portrait?: boolean;
  className?: string;
  figureClassName?: string;
  labels: { expand: string; close: string };
}) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const reducedMotion = useV2ReducedMotion();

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

  return (
    <>
      <figure className={`p2-media-figure${figureClassName ? ` ${figureClassName}` : ""}`}>
        <button
          type="button"
          className={`p2-media-trigger${portrait ? " is-portrait" : ""}${className ? ` ${className}` : ""}`}
          onClick={() => setOpen(true)}
          aria-label={`${labels.expand}: ${alt}`}
        >
          <span className="p2-media-frame">
            <Image
              src={publicPath(src)}
              alt={alt}
              width={width}
              height={height}
              sizes={sizes}
            />
          </span>
          <span className="p2-media-hint p2-mono" aria-hidden="true">
            <DossierIcon name="expand" size={13} /> {labels.expand}
          </span>
        </button>
        {meta || caption ? (
          <figcaption>
            {meta ? <span className="p2-mono">{meta}</span> : null}
            {meta && caption ? " " : ""}
            {caption}
          </figcaption>
        ) : null}
      </figure>

      <dialog
        ref={dialogRef}
        className="p2-lightbox-dialog"
        aria-label={caption || alt}
        onClick={(event) => {
          if (event.target === dialogRef.current) setOpen(false);
        }}
      >
        {open ? (
          <motion.div
            className="p2-lightbox-panel"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.985, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.24, ease: [0.2, 0.7, 0.2, 1] }
            }
          >
            <header className="p2-lightbox-head">
              <div>
                {meta ? <span className="p2-mono p2-lightbox-meta">{meta}</span> : null}
                <p className="p2-lightbox-caption">{caption || alt}</p>
              </div>
              <button
                type="button"
                className="p2-lightbox-close"
                aria-label={labels.close}
                onClick={() => setOpen(false)}
                autoFocus
              >
                <DossierIcon name="close" size={18} />
              </button>
            </header>
            <div className="p2-lightbox-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={publicPath(src)} alt={alt} />
            </div>
          </motion.div>
        ) : null}
      </dialog>
    </>
  );
}
