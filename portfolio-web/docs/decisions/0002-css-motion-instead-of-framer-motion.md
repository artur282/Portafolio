# ADR 0002 — CSS motion instead of an animation library

> **Superseded by [ADR 0004](./0004-adopt-motion-for-react.md) on 2026-10-21.** Kept as history of the first version.

## Context

The design calls for a typewriter welcome, a blinking caret and a short section reveal. The stack listed Framer Motion, but the standards demand Lighthouse ≥ 95 in all four categories and say that a slow site hurts more than no site.

## Decision

Implement the motion with CSS only:

- typewriter: `steps()` on a fixed-width monospace line;
- section reveal: a 300 ms `transform` + `opacity` animation;
- caret: a `step-end` border animation.

`prefers-reduced-motion: reduce` disables all of it and restores the full text immediately. No animation dependency is installed.

## Alternatives considered

- **Framer Motion / Motion.** More expressive for choreography, but adds JavaScript and a client boundary for effects that are cosmetic and short.
- **A JavaScript typewriter hook.** Requires hydration and a client component; CSS keeps the text in the server-rendered HTML.
- **No motion at all.** Cheapest, but loses the terminal personality the design asks for.

## Consequences

- Zero JavaScript for motion; the welcome text is present without hydration.
- The typewriter width is tied to the 21-character line; changing that string requires updating `typewriter` in `globals.css`.
- If a future effect needs sequencing, gesture support or shared layout transitions, revisit this decision and add the library then.
