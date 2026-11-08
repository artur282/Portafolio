"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { useState } from "react";

import type { SkillGroup, UiCopy } from "@/content/types";

export function SkillGrid({
  groups,
  ui,
}: {
  groups: SkillGroup[];
  ui: UiCopy["skills"];
}) {
  const [open, setOpen] = useState(groups[0]?.id ?? "");
  const reduce = useReducedMotion();

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {groups.map((group) => {
        const expanded = open === group.id;
        const panelId = `skill-panel-${group.id}`;

        return (
          <motion.div
            layout
            key={group.id}
            whileHover={reduce ? undefined : { y: -2 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="card card-flush self-start overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpen(expanded ? "" : group.id)}
              aria-expanded={expanded}
              aria-controls={panelId}
              className="w-full text-left"
            >
              <span className="flex items-center gap-1.5 border-b border-[rgba(34,197,94,0.18)] px-3 py-2">
                <span className="chrome-dot bg-mac-red" aria-hidden="true" />
                <span className="chrome-dot bg-mac-yellow" aria-hidden="true" />
                <span className="chrome-dot bg-mac-green" aria-hidden="true" />
                <span className="ml-2 text-[11px] text-accent">
                  {group.category}
                </span>
                <span aria-hidden="true" className="ml-auto text-dim">
                  {expanded ? "−" : "+"}
                </span>
                <span className="sr-only">
                  {expanded ? ui.collapse : ui.expand}
                </span>
              </span>
              <span className="block px-4 py-3 text-xs text-dim">
                <span className="text-accent">$</span> {group.command}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {expanded ? (
                <motion.div
                  id={panelId}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <ul className="flex flex-wrap gap-1.5 px-4 pb-4">
                    {group.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
