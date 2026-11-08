# ADR 0003 — Unmeasured metrics are pending, not zero

## Context

Caliber and Continuum are in construction. The site needs to present them now, without inventing numbers, and the same data layer has to be ready for the real benchmarks when they exist.

## Decision

Model every metric as `{ label, value: string | null }`. `null` means "not measured yet": the UI renders `pending`, never a number, and the integrity test forbids a placeholder string inside a non-null value. Projects in construction must have all metrics null. Published projects may only describe verified capabilities from their repository.

## Alternatives considered

- **Hide the metric block until the number exists.** Loses the shape of the evidence and makes the page look empty.
- **Show a plausible estimate (`~50 ms`).** Invents evidence; the standards explicitly forbid it.
- **Use a `TODO` string in the UI.** Leaks developer language into the product.

## Consequences

- The page is honest today and becomes evidence-rich by replacing `null` with a measured value.
- Adding a number without measurement fails `tests/content.test.ts`.
- The same rule protects links: planned blog posts cannot carry an `href`.
