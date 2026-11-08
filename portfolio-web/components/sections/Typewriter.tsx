"use client";

import { motion, useReducedMotion } from "motion/react";

export function Typewriter({ text }: { text: string }) {
  const reduce = useReducedMotion();

  return (
    <span className="inline-flex max-w-full items-baseline">
      <span className="inline-block overflow-hidden whitespace-nowrap">
        <motion.span
          className="inline-block"
          initial={reduce ? false : { width: 0 }}
          animate={{ width: `${text.length}ch` }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 1.1, delay: 0.15, ease: "linear" }
          }
        >
          {text}
        </motion.span>
      </span>
      <motion.span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1.1em] w-[2px] bg-accent align-[-0.15em]"
        animate={reduce ? undefined : { opacity: [1, 1, 0, 0] }}
        transition={
          reduce
            ? undefined
            : { duration: 1, repeat: Infinity, ease: "linear" }
        }
      />
    </span>
  );
}
