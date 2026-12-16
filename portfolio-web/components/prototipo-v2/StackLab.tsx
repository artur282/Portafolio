"use client";

import { useState, type CSSProperties } from "react";

import type { SiteContent } from "@/content/types";
import type { PrototypeV2Copy } from "@/lib/prototipo-v2-copy";
import { DossierIcon } from "./DossierIcon";
import { TechScene } from "./TechScenes";

function Scene({ groupId }: { groupId: string }) {
  switch (groupId) {
    case "languages":
      return (
        <div className="p2-stack-visual p2-stack-visual--languages" aria-hidden="true">
          <span className="p2-visual-bracket">{"{"}</span>
          <div className="p2-visual-code">
            <i />
            <i />
            <i />
          </div>
          <span className="p2-visual-bracket">{"}"}</span>
          <span className="p2-visual-token p2-visual-token--a" />
          <span className="p2-visual-token p2-visual-token--b" />
        </div>
      );
    case "backend":
      return (
        <div className="p2-stack-visual p2-stack-visual--backend" aria-hidden="true">
          <div className="p2-visual-box p2-visual-box--one" />
          <div className="p2-visual-box p2-visual-box--two" />
          <div className="p2-visual-box p2-visual-box--three" />
          <span className="p2-visual-line p2-visual-line--one" />
          <span className="p2-visual-line p2-visual-line--two" />
          <span className="p2-visual-packet p2-visual-packet--one" />
          <span className="p2-visual-packet p2-visual-packet--two" />
        </div>
      );
    case "native":
      return (
        <div className="p2-stack-visual p2-stack-visual--native" aria-hidden="true">
          <div className="p2-visual-window p2-visual-window--back" />
          <div className="p2-visual-window p2-visual-window--mid" />
          <div className="p2-visual-window p2-visual-window--front">
            <span />
            <span />
            <span />
          </div>
          <span className="p2-visual-ripple" />
        </div>
      );
    case "frontend":
      return (
        <div className="p2-stack-visual p2-stack-visual--frontend" aria-hidden="true">
          <div className="p2-visual-node p2-visual-node--one" />
          <div className="p2-visual-node p2-visual-node--two" />
          <div className="p2-visual-node p2-visual-node--three" />
          <span className="p2-visual-link p2-visual-link--one" />
          <span className="p2-visual-link p2-visual-link--two" />
          <span className="p2-visual-cursor" />
        </div>
      );
    case "data":
      return (
        <div className="p2-stack-visual p2-stack-visual--data" aria-hidden="true">
          <div className="p2-visual-db">
            <span />
            <span />
            <span />
          </div>
          <div className="p2-visual-rows">
            <span />
            <span />
            <span />
            <span />
          </div>
          <span className="p2-visual-index" />
        </div>
      );
    case "ai":
      return (
        <div className="p2-stack-visual p2-stack-visual--ai" aria-hidden="true">
          <div className="p2-visual-vector">
            {Array.from({ length: 7 }).map((_, index) => (
              <span key={index} style={{ "--i": index } as CSSProperties} />
            ))}
          </div>
          <div className="p2-visual-prompt">
            <span />
            <span />
            <span />
          </div>
          <span className="p2-visual-pulse" />
        </div>
      );
    case "infrastructure":
      return (
        <div className="p2-stack-visual p2-stack-visual--infrastructure" aria-hidden="true">
          <div className="p2-visual-container p2-visual-container--one" />
          <div className="p2-visual-container p2-visual-container--two" />
          <div className="p2-visual-container p2-visual-container--three" />
          <span className="p2-visual-pipe" />
          <span className="p2-visual-pipe p2-visual-pipe--two" />
        </div>
      );
    default:
      return (
        <div className="p2-stack-visual p2-stack-visual--practices" aria-hidden="true">
          <div className="p2-visual-check p2-visual-check--one">
            <DossierIcon name="check" size={16} />
          </div>
          <div className="p2-visual-check p2-visual-check--two">
            <DossierIcon name="check" size={16} />
          </div>
          <div className="p2-visual-check p2-visual-check--three">
            <DossierIcon name="check" size={16} />
          </div>
          <span className="p2-visual-scan" />
        </div>
      );
  }
}

export function StackLab({
  site,
  copy,
}: {
  site: SiteContent;
  copy: PrototypeV2Copy;
}) {
  const groups = site.skillGroups;
  const firstGroup = groups[0];
  const [activeGroup, setActiveGroup] = useState(firstGroup?.id ?? "");
  const [activeItem, setActiveItem] = useState(firstGroup?.items[0] ?? "");
  const group = groups.find((item) => item.id === activeGroup) ?? firstGroup;

  if (!group) return null;

  const tech = group.items.includes(activeItem) ? activeItem : group.items[0];
  const groupIndex = groups.findIndex((item) => item.id === group.id);

  const selectGroup = (id: string) => {
    const next = groups.find((item) => item.id === id);
    if (!next) return;
    setActiveGroup(id);
    setActiveItem(next.items[0] ?? "");
  };

  const selectTech = (groupId: string, item: string) => {
    setActiveGroup(groupId);
    setActiveItem(item);
  };

  return (
    <div className="p2-stack-layout">
      <div className="p2-stack-stage">
        <div className="p2-stack-stage-head">
          <span className="p2-mono">{group.command}</span>
          <span className="p2-stack-stage-badge p2-mono">
            {String(groupIndex + 1).padStart(2, "0")} / {group.category}
          </span>
        </div>
        <div className="p2-stack-scene" key={`${group.id}-${tech}`}>
          <TechScene tech={tech} fallback={<Scene groupId={group.id} />} />
          <span className="p2-stack-scene-tech">{tech}</span>
        </div>
        <p className="p2-stack-stage-hint">{copy.stack.hint}</p>
      </div>

      <div className="p2-stack-rows">
        {groups.map((item, index) => {
          const isGroupActive = item.id === group.id;
          return (
            <article
              key={item.id}
              className={`p2-stack-row${isGroupActive ? " is-active" : ""}`}
            >
              <span className="p2-stack-num p2-mono">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="p2-stack-category">
                <button
                  type="button"
                  className="p2-stack-category-btn"
                  onClick={() => selectGroup(item.id)}
                  aria-pressed={isGroupActive}
                >
                  {item.category}
                </button>
              </h3>
              <ul className="p2-stack-items">
                {item.items.map((techItem) => {
                  const isActive = isGroupActive && techItem === tech;
                  return (
                    <li key={techItem}>
                      <button
                        type="button"
                        className={`p2-stack-chip${isActive ? " is-active" : ""}`}
                        aria-pressed={isActive}
                        onClick={() => selectTech(item.id, techItem)}
                        onMouseEnter={() => selectTech(item.id, techItem)}
                        onFocus={() => selectTech(item.id, techItem)}
                      >
                        {techItem}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
