"use client";

import {
  motion,
  type Transition,
} from "motion/react";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

const REVEAL_TAGS = {
  div: motion.div,
  article: motion.article,
  aside: motion.aside,
  figure: motion.figure,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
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

export function useV2InView<T extends Element>({
  threshold = 0.12,
  rootMargin = "0px 0px -8% 0px",
  once = true,
}: {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
} = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setInView(true), 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, inView] as const;
}

function revealOffset(variant: "up" | "left" | "right" | "fade" | "scale") {
  switch (variant) {
    case "left":
      return { opacity: 0, x: -24 };
    case "right":
      return { opacity: 0, x: 24 };
    case "fade":
      return { opacity: 0 };
    case "scale":
      return { opacity: 0, scale: 0.96 };
    default:
      return { opacity: 0, y: 22 };
  }
}

export function V2Reveal({
  as = "div",
  id,
  className = "",
  children,
  delay = 0,
  variant = "up",
  once = true,
}: {
  as?: ElementType;
  id?: string;
  className?: string;
  children: ReactNode;
  delay?: number;
  variant?: "up" | "left" | "right" | "fade" | "scale";
  once?: boolean;
}) {
  const [ref, inView] = useV2InView<HTMLElement>({ threshold: 0.08, once });
  const reduced = useV2ReducedMotion();
  const MotionTag = REVEAL_TAGS[as as keyof typeof REVEAL_TAGS] ?? motion.div;
  const show = reduced || inView;
  const transition: Transition = reduced
    ? { duration: 0 }
    : { duration: 0.7, delay: delay / 1000, ease: [0.2, 0.7, 0.2, 1] };

  return (
    <MotionTag
      ref={ref as never}
      id={id}
      className={`p2-reveal p2-reveal--${variant}${inView ? " is-visible" : ""} ${className}`}
      style={{ "--p2-delay": `${delay}ms` } as CSSProperties}
      initial={reduced ? false : revealOffset(variant)}
      animate={show ? { opacity: 1, x: 0, y: 0, scale: 1 } : revealOffset(variant)}
      transition={transition}
    >
      {children}
    </MotionTag>
  );
}

export function V2Line({ className = "" }: { className?: string }) {
  const [ref, inView] = useV2InView<HTMLSpanElement>({ threshold: 0.2 });
  const reduced = useV2ReducedMotion();

  return (
    <motion.span
      ref={ref}
      className={`p2-draw-line${inView ? " is-visible" : ""} ${className}`}
      aria-hidden="true"
      initial={reduced ? false : { scaleX: 0 }}
      animate={{ scaleX: inView || reduced ? 1 : 0 }}
      transition={reduced ? { duration: 0 } : { duration: 1, delay: 0.12, ease: [0.2, 0.7, 0.2, 1] }}
      style={{ originX: 0 }}
    />
  );
}
