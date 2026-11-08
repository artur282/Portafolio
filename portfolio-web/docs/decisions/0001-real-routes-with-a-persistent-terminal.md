# ADR 0001 — Real routes with a persistent terminal shell

## Context

The site is a terminal, but it also has to be linkable, indexable and readable by a reviewer who does not type a single command. The navigation, the terminal commands and the section content must stay in sync.

## Decision

Use one real App Router route per section (`/about`, `/projects`, …) and keep the terminal window in the root layout as a persistent client shell. The section registry in `lib/sections.ts` is the single mapping between command, path, title and description. `cd <section>` uses `router.push`; the sidebar and top navigation use `next/link` against the same registry.

## Alternatives considered

- **Single client-rendered page with internal state.** Simpler, but every section would share one URL, metadata per section would be impossible and deep links would break.
- **Hash routing (`/#projects`).** Cheap, but weak for SEO and for sharing a section.
- **Duplicate command and route tables.** The two would drift; the registry test would not catch it.

## Consequences

- Each section has metadata, a canonical URL and a sitemap entry.
- Navigation state is URL-driven; the command output clears on navigation, while command history survives because the shell persists.
- Adding a section requires one registry entry, one route file and one section component; the reachability test enforces the first two.
