"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import type { Locale, NoteId, SiteContent } from "@/content/types";
import type { PrototypeV2Copy, PrototypeV2SectionKey } from "@/lib/prototipo-v2-copy";
import { DossierIcon } from "./DossierIcon";

type PaletteGroup = "sections" | "projects" | "notes";

interface PaletteItem {
  id: string;
  group: PaletteGroup;
  label: string;
  detail: string;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  site,
  copy,
  sections,
  locale,
  onNavigate,
  onOpenProject,
  onOpenNote,
}: {
  open: boolean;
  onClose: () => void;
  site: SiteContent;
  copy: PrototypeV2Copy;
  sections: PrototypeV2SectionKey[];
  locale: Locale;
  onNavigate: (section: PrototypeV2SectionKey) => void;
  onOpenProject: (projectId: string) => void;
  onOpenNote: (noteId: NoteId) => void;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const listId = "p2-palette-list";

  const sectionEntries = useMemo<PaletteItem[]>(
    () =>
      sections.map((section) => ({
        id: `palette-section-${section}`,
        group: "sections",
        label: copy.nav[section],
        detail: copy.map.descriptions[section],
        action: () => onNavigate(section),
      })),
    [copy, onNavigate, sections],
  );

  const projectEntries = useMemo<PaletteItem[]>(
    () =>
      site.projects.map((project) => ({
        id: `palette-project-${project.id}`,
        group: "projects",
        label: project.name,
        detail: project.kind,
        action: () => onOpenProject(project.id),
      })),
    [onOpenProject, site.projects],
  );

  const noteEntries = useMemo<PaletteItem[]>(
    () =>
      site.posts.flatMap((post) =>
        post.noteId
          ? [
              {
                id: `palette-note-${post.noteId}`,
                group: "notes" as const,
                label: post.title,
                detail: post.tags.join(" · "),
                action: () => onOpenNote(post.noteId as NoteId),
              },
            ]
          : [],
      ),
    [onOpenNote, site.posts],
  );

  const allItems = useMemo(
    () => [...sectionEntries, ...projectEntries, ...noteEntries],
    [noteEntries, projectEntries, sectionEntries],
  );

  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? allItems.filter((item) =>
        [item.label, item.detail, item.group].some((value) =>
          value.toLowerCase().includes(normalized),
        ),
      )
    : allItems;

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
    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("cancel", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("cancel", handleClose);
      if (dialog.open) dialog.close();
    };
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const runItem = (item: PaletteItem | undefined) => {
    if (!item) return;
    const action = item.action;
    onClose();
    window.setTimeout(action, 40);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((current) => (filtered.length ? (current + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current) => (filtered.length ? (current - 1 + filtered.length) % filtered.length : 0));
    } else if (event.key === "Home") {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActive(Math.max(0, filtered.length - 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      runItem(filtered[active]);
    }
  };

  const groups: Array<{ key: PaletteGroup; label: string }> = [
    { key: "sections", label: copy.search.sectionsLabel },
    { key: "projects", label: copy.search.projectsLabel },
    { key: "notes", label: copy.search.notesLabel },
  ];

  return (
    <dialog
      ref={dialogRef}
      className="p2-palette-dialog"
      aria-label={copy.search.open}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      {open ? (
        <div className="p2-palette-panel">
          <div className="p2-palette-input-row">
            <DossierIcon name="search" size={18} />
            <input
              type="search"
              className="p2-palette-input"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder={copy.search.placeholder}
              aria-label={copy.search.placeholder}
              aria-controls={listId}
              aria-activedescendant={filtered[active]?.id}
              autoFocus
            />
            <button
              type="button"
              className="p2-palette-close"
              aria-label={copy.search.close}
              onClick={onClose}
            >
              <DossierIcon name="close" size={16} />
            </button>
          </div>

          <div className="p2-palette-list" id={listId} role="listbox" aria-label={copy.search.placeholder}>
            {filtered.length === 0 ? (
              <p className="p2-palette-empty">{copy.search.empty}</p>
            ) : (
              groups.map((group) => {
                const items = filtered.filter((item) => item.group === group.key);
                if (items.length === 0) return null;
                return (
                  <div key={group.key} className="p2-palette-group" role="group" aria-label={group.label}>
                    <p className="p2-palette-group-label p2-mono">{group.label}</p>
                    {items.map((item) => {
                      const index = filtered.indexOf(item);
                      return (
                        <button
                          key={item.id}
                          id={item.id}
                          type="button"
                          role="option"
                          aria-selected={index === active}
                          className={`p2-palette-item${index === active ? " is-active" : ""}`}
                          onMouseEnter={() => setActive(index)}
                          onClick={() => runItem(item)}
                        >
                          <span className="p2-palette-item-label">{item.label}</span>
                          <span className="p2-palette-item-detail">{item.detail}</span>
                          <DossierIcon name="arrowRight" size={14} />
                        </button>
                      );
                    })}
                  </div>
                );
              })
            )}
          </div>
          <footer className="p2-palette-foot">
            <span className="p2-mono">{copy.search.hint}</span>
            <span className="p2-mono">ESC · {locale.toUpperCase()}</span>
          </footer>
        </div>
      ) : null}
    </dialog>
  );
}
