"use client";

import { useState, type CSSProperties } from "react";

import type { PrototypeV2Copy, PrototypeV2SectionKey } from "@/lib/prototipo-v2-copy";
import { BrandMark } from "./BrandMark";
import { DossierIcon, type DossierIconName } from "./DossierIcon";

const VIEW_WIDTH = 600;
const VIEW_HEIGHT = 460;
const CENTER_X = VIEW_WIDTH / 2;
const CENTER_Y = VIEW_HEIGHT / 2;

const NODES: Array<{
  key: PrototypeV2SectionKey;
  x: number;
  y: number;
  icon: DossierIconName;
}> = [
  { key: "profile", x: 154, y: 72, icon: "profile" },
  { key: "projects", x: 318, y: 58, icon: "projects" },
  { key: "demos", x: 482, y: 120, icon: "demos" },
  { key: "stack", x: 506, y: 294, icon: "stack" },
  { key: "experience", x: 360, y: 390, icon: "experience" },
  { key: "blog", x: 154, y: 378, icon: "blog" },
  { key: "contact", x: 74, y: 224, icon: "contact" },
];

function edgePath(x: number, y: number) {
  const midX = (CENTER_X + x) / 2 + (y - CENTER_Y) * 0.12;
  const midY = (CENTER_Y + y) / 2 - (x - CENTER_X) * 0.12;
  return `M ${CENTER_X} ${CENTER_Y} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${x} ${y}`;
}

export function SystemMap({
  copy,
  onNavigate,
}: {
  copy: PrototypeV2Copy;
  onNavigate: (section: PrototypeV2SectionKey) => void;
}) {
  const [active, setActive] = useState<PrototypeV2SectionKey | null>(null);
  const activeNode = NODES.find((node) => node.key === active);
  const activeIndex = NODES.findIndex((node) => node.key === active);

  return (
    <aside className="p2-map-panel" aria-label={copy.map.title}>
      <div className="p2-map-head">
        <span>{copy.map.title}</span>
        <span className="p2-mono">{copy.map.figure}</span>
      </div>

      <div className="p2-map-stage">
        <svg
          className="p2-map-svg"
          viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {NODES.map((node, index) => (
            <path
              key={node.key}
              d={edgePath(node.x, node.y)}
              pathLength={1}
              className={`p2-map-edge${active === node.key ? " is-active" : ""}`}
              style={{ "--i": index } as CSSProperties}
            />
          ))}
          {NODES.map((node) => (
            <path
              key={`pulse-${node.key}`}
              d={edgePath(node.x, node.y)}
              pathLength={1}
              className={`p2-map-pulse${active === node.key ? " is-active" : ""}`}
              aria-hidden="true"
            />
          ))}
        </svg>

        <div className="p2-map-core" aria-hidden="true">
          <BrandMark size={34} />
          <span>{copy.map.core}</span>
        </div>

        {NODES.map((node, index) => (
          <a
            key={node.key}
            href={`#p2-${node.key}`}
            className={`p2-map-node${active === node.key ? " is-active" : ""}`}
            style={{
              left: `${(node.x / VIEW_WIDTH) * 100}%`,
              top: `${(node.y / VIEW_HEIGHT) * 100}%`,
            }}
            onPointerEnter={() => setActive(node.key)}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(node.key)}
            onBlur={() => setActive(null)}
            onClick={(event) => {
              event.preventDefault();
              setActive(node.key);
              onNavigate(node.key);
            }}
          >
            <span className="p2-map-node-top">
              <span className="p2-mono">{String(index + 1).padStart(2, "0")}</span>
              <DossierIcon name={node.icon} size={14} />
            </span>
            <span className="p2-map-node-label">{copy.nav[node.key]}</span>
          </a>
        ))}
      </div>

      <div className="p2-map-foot">
        <span className="p2-map-foot-index p2-mono">
          {activeNode ? String(activeIndex + 1).padStart(2, "0") : copy.map.figure}
        </span>
        <p
          key={active ?? "hint"}
          className={`p2-map-desc${activeNode ? " is-active" : ""}`}
        >
          {activeNode ? copy.map.descriptions[activeNode.key] : copy.map.hint}
        </p>
      </div>
    </aside>
  );
}
