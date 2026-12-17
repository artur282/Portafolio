"use client";

import {
  Background,
  BackgroundVariant,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  ReactFlowProvider,
  type Edge,
  type Node,
  type NodeProps,
  type NodeTypes,
  useNodesInitialized,
  useReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";

import type { Locale } from "@/content/types";
import {
  V2_INTERACTION_COPY,
  type PrototypeV2ProjectId,
} from "@/lib/prototipo-v2-interactions";
import type { PrototypeV2Copy } from "@/lib/prototipo-v2-copy";
import { DossierIcon } from "./DossierIcon";
import { useV2ReducedMotion } from "./PrototypeV2Motion";

const NODE_WIDTH = 228;
const NODE_HEIGHT = 96;

interface ArchNodeData extends Record<string, unknown> {
  index: number;
  title: string;
  selected: boolean;
  inStep: boolean;
  onSelect: (index: number) => void;
}

type ArchNode = Node<ArchNodeData, "dossier">;

const DESKTOP_POSITIONS: Array<[number, number]> = [
  [0, 32],
  [390, 32],
  [0, 232],
  [390, 232],
];

const MOBILE_POSITIONS: Array<[number, number]> = [
  [0, 0],
  [0, 158],
  [0, 316],
  [0, 474],
];

const EDGE_HANDLES: Record<"desktop" | "mobile", Array<[string, string]>> = {
  desktop: [
    ["right", "left"],
    ["bottom", "top"],
    ["right", "left"],
  ],
  mobile: [
    ["bottom", "top"],
    ["bottom", "top"],
    ["bottom", "top"],
  ],
};

const PROJECT_EDGES: Record<PrototypeV2ProjectId, Array<[number, number]>> = {
  fin: [
    [0, 1],
    [1, 2],
    [2, 3],
  ],
  "aurea-studio": [
    [0, 1],
    [1, 2],
    [2, 3],
  ],
  aurea: [
    [0, 1],
    [1, 2],
    [2, 3],
  ],
  oxidezap: [
    [0, 1],
    [1, 2],
    [2, 3],
  ],
};

const STEP_NODES: Record<PrototypeV2ProjectId, number[][]> = {
  fin: [
    [0, 1],
    [2],
    [3],
  ],
  "aurea-studio": [
    [0, 1],
    [2],
    [3],
  ],
  aurea: [
    [0, 1],
    [2],
    [3],
  ],
  oxidezap: [
    [0],
    [1, 2],
    [3],
  ],
};

function ArchitectureNode({ data }: NodeProps<ArchNode>) {
  return (
    <>
      <Handle
        type="target"
        position={Position.Left}
        id="left"
        className="p2-arch-handle"
        isConnectable={false}
      />
      <Handle
        type="target"
        position={Position.Top}
        id="top"
        className="p2-arch-handle"
        isConnectable={false}
      />
      <button
        type="button"
        className={`p2-arch-node${data.selected ? " is-selected" : ""}${
          data.inStep ? " is-step" : ""
        }`}
        aria-pressed={data.selected}
        onClick={(event) => {
          event.stopPropagation();
          data.onSelect(data.index);
        }}
      >
        <span className="p2-arch-node-top">
          <span className="p2-arch-node-num p2-mono">
            {String(data.index + 1).padStart(2, "0")}
          </span>
          <span className="p2-arch-node-dot" aria-hidden="true" />
        </span>
        <span className="p2-arch-node-title">{data.title}</span>
      </button>
      <Handle
        type="source"
        position={Position.Right}
        id="right"
        className="p2-arch-handle"
        isConnectable={false}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        className="p2-arch-handle"
        isConnectable={false}
      />
    </>
  );
}

const NODE_TYPES: NodeTypes = {
  dossier: ArchitectureNode,
};

function ArchitectureFlow({
  nodes,
  edges,
  mobileLayout,
  controlsLabel,
}: {
  nodes: ArchNode[];
  edges: Edge[];
  mobileLayout: boolean;
  controlsLabel: string;
}) {
  const { fitView } = useReactFlow();
  const nodesInitialized = useNodesInitialized();

  useEffect(() => {
    if (!nodesInitialized) return;
    const padding = mobileLayout ? "10%" : "8%";
    const frame = window.requestAnimationFrame(() => {
      fitView({ padding, maxZoom: 1.18, duration: 0 });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [fitView, mobileLayout, nodesInitialized]);

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={NODE_TYPES}
      fitView
      fitViewOptions={{ padding: mobileLayout ? "10%" : "8%", maxZoom: 1.18 }}
      minZoom={0.4}
      maxZoom={1.6}
      nodesDraggable={false}
      nodesConnectable={false}
      elementsSelectable
      nodesFocusable={false}
      edgesFocusable={false}
      panOnDrag={false}
      zoomOnScroll={false}
      zoomOnPinch
      zoomOnDoubleClick={false}
      preventScrolling={false}
      proOptions={{ hideAttribution: false }}
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={20}
        size={1}
        color="var(--p2-line-strong)"
      />
      <Controls
        position="bottom-left"
        showInteractive={false}
        showFitView={false}
        aria-label={controlsLabel}
      />
    </ReactFlow>
  );
}

export function ArchitectureExplorer({
  projectId,
  copy,
  locale,
}: {
  projectId: PrototypeV2ProjectId;
  copy: PrototypeV2Copy;
  locale: Locale;
}) {
  const interaction = V2_INTERACTION_COPY[locale];
  const ui = interaction.explorer;
  const projectCopy = interaction.projects[projectId];
  const reducedMotion = useV2ReducedMotion();
  const [mobileLayout, setMobileLayout] = useState(false);
  const [viewReset, setViewReset] = useState(0);
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 1020px)");
    const update = () => setMobileLayout(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const selectNode = useCallback((index: number) => {
    setSelected(index);
  }, []);

  const projectEdges = PROJECT_EDGES[projectId];
  const stepNodes = useMemo(
    () => STEP_NODES[projectId][step] ?? [0],
    [projectId, step],
  );
  const activeEdges = useMemo(
    () =>
      projectEdges.flatMap(([source, target], index) =>
        index === step || source === selected || target === selected ? [index] : [],
      ),
    [projectEdges, selected, step],
  );

  const nodes = useMemo<ArchNode[]>(() => {
    const positions = mobileLayout ? MOBILE_POSITIONS : DESKTOP_POSITIONS;
    return projectCopy.nodes.map((node, index) => {
      const position = positions[index] ?? [0, 0];
      return {
        id: `node-${index}`,
        type: "dossier",
        position: { x: position[0], y: position[1] },
        width: NODE_WIDTH,
        height: NODE_HEIGHT,
        draggable: false,
        connectable: false,
        className: "p2-arch-flow-node",
        data: {
          index,
          title: node.title,
          selected: selected === index,
          inStep: stepNodes.includes(index),
          onSelect: selectNode,
        },
      };
    });
  }, [mobileLayout, projectCopy.nodes, selectNode, selected, stepNodes]);

  const edges = useMemo<Edge[]>(
    () => {
      const handleLayout = EDGE_HANDLES[mobileLayout ? "mobile" : "desktop"];
      return projectEdges.map(([source, target], index) => {
        const active = activeEdges.includes(index);
        const [sourceHandle, targetHandle] = handleLayout[index] ?? [
          "right",
          "left",
        ];
        return {
          id: `edge-${index}`,
          source: `node-${source}`,
          target: `node-${target}`,
          sourceHandle,
          targetHandle,
          type: "bezier",
          animated: active,
          label: projectCopy.edges[index] ?? "",
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 15,
            height: 15,
            color: active ? "var(--p2-coral)" : "var(--p2-line-strong)",
          },
          style: {
            stroke: active ? "var(--p2-coral)" : "var(--p2-line-strong)",
            strokeWidth: active ? 2.2 : 1.3,
          },
          labelStyle: {
            fill: active ? "var(--p2-coral-deep)" : "var(--p2-ink-soft)",
            fontFamily: "var(--p2-font-mono)",
            fontSize: 11,
            fontWeight: active ? 600 : 400,
            letterSpacing: "0.02em",
          },
          labelBgStyle: {
            fill: "var(--p2-paper-elev)",
            fillOpacity: 0.94,
          },
          labelBgPadding: [5, 3] as [number, number],
          labelBgBorderRadius: 2,
        };
      });
    },
    [activeEdges, mobileLayout, projectCopy.edges, projectEdges],
  );

  const selectedNode = projectCopy.nodes[selected] ?? projectCopy.nodes[0];
  const activeStep = projectCopy.steps[step] ?? projectCopy.steps[0];
  const selectedNodeId = `node-${selected}`;

  const connections = projectEdges.flatMap(([source, target], index) => {
    const label = projectCopy.edges[index] ?? "";
    if (`node-${source}` === selectedNodeId) {
      return [`→ ${projectCopy.nodes[target]?.title ?? ""} · ${label}`];
    }
    if (`node-${target}` === selectedNodeId) {
      return [`← ${projectCopy.nodes[source]?.title ?? ""} · ${label}`];
    }
    return [];
  });

  const setStepIndex = (nextStep: number) => {
    const normalized = (nextStep + projectCopy.steps.length) % projectCopy.steps.length;
    setStep(normalized);
    setSelected(STEP_NODES[projectId][normalized]?.[0] ?? 0);
  };

  const motionTransition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.24, ease: [0.2, 0.7, 0.2, 1] as [number, number, number, number] };

  return (
    <div className="p2-arch-explorer" data-p2-tour="architecture">
      <div className="p2-arch-head">
        <span className="p2-arch-title">{copy.projects.piecesTitle}</span>
        <span className="p2-arch-badge p2-mono">{projectId.toUpperCase()} · React Flow</span>
      </div>

      <p className="p2-arch-hint">{ui.hint}</p>

      <div
        className={`p2-arch-stage${mobileLayout ? " is-mobile" : ""}`}
        data-testid="architecture-flow"
      >
        <ReactFlowProvider
          key={`${locale}-${projectId}-${mobileLayout ? "mobile" : "desktop"}-${viewReset}`}
        >
          <ArchitectureFlow
            nodes={nodes}
            edges={edges}
            mobileLayout={mobileLayout}
            controlsLabel={copy.projects.piecesTitle}
          />
        </ReactFlowProvider>
        <button
          type="button"
          className="p2-arch-reset p2-mono"
          onClick={() => setViewReset((current) => current + 1)}
        >
          <DossierIcon name="arrowUp" size={12} />
          {ui.resetView}
        </button>
      </div>

      <div className="p2-arch-detail">
        <div className="p2-arch-panel">
          <p className="p2-arch-panel-label p2-mono">{ui.selectedLabel}</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selected}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={motionTransition}
            >
              <h4 className="p2-arch-panel-title">
                <span className="p2-mono">
                  {String(selected + 1).padStart(2, "0")}
                </span>{" "}
                {selectedNode?.title}
              </h4>
              <p className="p2-arch-panel-text">{selectedNode?.detail}</p>
              {connections.length > 0 ? (
                <div className="p2-arch-connections">
                  <span className="p2-arch-panel-label p2-mono">
                    {ui.connectionsLabel}
                  </span>
                  <ul>
                    {connections.map((connection) => (
                      <li key={connection}>{connection}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="p2-arch-steps">
          <div className="p2-arch-steps-head">
            <span className="p2-arch-panel-label p2-mono">
              {ui.stepLabel} · {String(step + 1).padStart(2, "0")} /{" "}
              {String(projectCopy.steps.length).padStart(2, "0")}
            </span>
            <div className="p2-arch-step-dots" role="group" aria-label={ui.stepLabel}>
              {projectCopy.steps.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  className={`p2-arch-step-dot${step === index ? " is-active" : ""}`}
                  aria-label={`${ui.stepLabel} ${index + 1}: ${item.title}`}
                  aria-pressed={step === index}
                  onClick={() => setStepIndex(index)}
                >
                  <span className="p2-mono">{String(index + 1).padStart(2, "0")}</span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              className="p2-arch-step-copy"
              initial={reducedMotion ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -8 }}
              transition={motionTransition}
            >
              <h4 className="p2-arch-step-title">{activeStep?.title}</h4>
              <p className="p2-arch-panel-text">{activeStep?.detail}</p>
            </motion.div>
          </AnimatePresence>

          <div className="p2-arch-step-actions">
            <button
              type="button"
              className="p2-btn p2-btn--ghost p2-btn--small"
              onClick={() => setStepIndex(step - 1)}
            >
              <DossierIcon name="arrowLeft" size={14} /> {ui.previous}
            </button>
            <button
              type="button"
              className="p2-btn p2-btn--primary p2-btn--small"
              onClick={() => setStepIndex(step + 1)}
            >
              {ui.next} <DossierIcon name="arrowRight" size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
