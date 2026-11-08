# ADR 0004 — Adopt Motion for React for the site animations

> Supersedes [ADR 0002](./0002-css-motion-instead-of-framer-motion.md).
> Date: 2026-10-21.

## Context

The first version used CSS only for the typewriter and the section reveal. The owner then asked to use the current **Motion** package (formerly Framer Motion), read the latest documentation at motion.dev, and match the reference portfolio more closely. The site now has a typewriter, expandable skill panels, copy feedback and project-card hover states — enough interactive motion to justify a library. Terminal output and route changes are deliberately excluded from animation: the owner wants command entry to feel like a real shell, not a page transition.

## Decision

Install `motion@14.5.0` and use its React entry point (`motion/react`):

- `motion.span` for the typewriter width and the blinking caret.
- `motion.div` with layout/height animation for the expandable skill terminals.
- `motion.article` hover feedback for project cards and `motion.span` feedback for copy buttons.
- **No `AnimatePresence` for terminal output or route changes.** Command output is plain HTML appended immediately, and `cd`/nav changes render the next section instantly. This is the terminal-authenticity rule.
- `useReducedMotion` disables non-essential motion; the global `prefers-reduced-motion` rule remains as a safety net.

CSS remains for static hover transitions, focus rings and the reduced-motion fallback.

## Alternatives considered

- **Keep CSS only.** It was the first decision, but the owner explicitly requested Motion and the interaction surface grew.
- **Install `framer-motion`.** Same library, old package name; `motion` is the current package and import path.
- **Use the native View Transition API.** Valid for route changes, but it does not cover the typewriter, expandable panels or output-line entrance with the same API.

## Consequences

- Motion is tree-shaken and client-only; the static HTML still contains every section and the welcome text, so SEO and first paint do not depend on it.
- The typewriter animates `width` once (a short layout animation); the rest uses `transform`/`opacity`.
- Terminal output and route changes have no animation; this is intentional and part of the product's shell realism.
- Every animation path checks `useReducedMotion`; tests and Lighthouse run against the same build.
- Bundle and performance are measured in the README. If motion grows into a performance problem, the ADR is the place to revisit it.
