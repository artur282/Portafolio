"use client";

import { useEffect, useState, type ElementType, type ReactNode } from "react";

const REVEAL_TAGS = {
  div: "div",
  article: "article",
  aside: "aside",
  figure: "figure",
  h2: "h2",
  h3: "h3",
  p: "p",
} as const;

export function useV2ReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

// Content renders visible at rest. Section entry animation is intentionally
// absent so the dossier is readable before hydration and without JavaScript.
export function V2Reveal({
  as = "div",
  id,
  className = "",
  children,
  variant = "up",
}: {
  as?: ElementType;
  id?: string;
  className?: string;
  children: ReactNode;
  delay?: number;
  variant?: "up" | "left" | "right" | "fade" | "scale";
  once?: boolean;
}) {
  const Tag = (REVEAL_TAGS[as as keyof typeof REVEAL_TAGS] ?? "div") as ElementType;
  void variant;
  return (
    <Tag id={id} className={className}>
      {children}
    </Tag>
  );
}

export function V2Line({ className = "" }: { className?: string }) {
  return <span className={`p2-draw-line ${className}`} aria-hidden="true" />;
}
