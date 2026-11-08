# Luis Cruz — Backend & AI Engineering Portfolio

Two backend systems, planned and documented before the first line of code.
This repository is the hub: the market decision, the standards and the honest status of both projects.

> **Status: plan stage.** Caliber and Continuum each have a public repository with a README, roadmap, architecture, demo script, metrics plan, decision notes and a wiki. There is **no implementation code for either project and no published metric** yet; `portfolio-web` is the presentation layer. The code will be built in phases; a number is published only when it is measured.

---

## The two projects

| Project | What it will be | Stack | Market signal it answers |
|---|---|---|---|
| **[Caliber](https://github.com/artur282/Caliber)** · [wiki](https://github.com/artur282/Caliber/wiki) | A quality lab for search and RAG: one corpus, one golden set, three retrievers (full-text vs vector vs hybrid) and reproducible **recall@k, MRR and nDCG**. | Python · FastAPI · SQLAlchemy · PostgreSQL + pgvector · Docker · GitHub Actions | Python appears in **26.5%** of Spanish backend postings; AI/LLM appears in **11%**; RAG evaluation is the differentiator. |
| **[Continuum](https://github.com/artur282/Continuum)** · [wiki](https://github.com/artur282/Continuum/wiki) | A durable execution engine: workflows that survive crashes, event-sourced journal, retries, timers, signals and **exactly-once effects** planned to be verified with crash-injection tests. | Rust · Tokio · Axum · SQLx · PostgreSQL · Docker · GitHub Actions | Rust appears in **15%** of Spanish postings and **70.6%** of Swiss/German postings; the market pays for systems, not CRUD. |

Both plans follow the same evidence contract: CI from the first commit, a 60-second demo, a README with real numbers only when measured, ADRs, learning docs and an honest limitations section.

## Why these two

The decision came from a market study of **100 real backend postings** (LinkedIn, Spain + Switzerland/Germany, August 2026) and **58 live postings** reviewed in November 2026:

- **Spain is Python-first**: Python 26.5%, Rust 15%, AI/LLM 11%. The best-fit roles are Python/FastAPI backend + RAG/LLM.
- **Switzerland/Germany is Rust-first**: Rust 70.6%, Python 0. A Python-only portfolio does not open that market.
- **Hiring managers read evidence, not plans**: a README with a demo, measured metrics, architecture, ADRs and honest limitations. A personal site helps communication; it does not replace a working system.

Caliber targets the Spanish market. Continuum targets the Rust/systems market. The two are independent: no shared runtime, no shared database, no coupling.

## How to review the plans (5 minutes each)

**Caliber**
1. Read [`README.md`](https://github.com/artur282/Caliber#readme) — the problem, the 60-second demo and the scope.
2. Read [`docs/PLAN.md`](https://github.com/artur282/Caliber/blob/main/docs/PLAN.md) — phases, tasks and acceptance criteria.
3. Read [`docs/ARCHITECTURE.md`](https://github.com/artur282/Caliber/blob/main/docs/ARCHITECTURE.md) and [`docs/DECISIONS.md`](https://github.com/artur282/Caliber/blob/main/docs/DECISIONS.md).
4. Open the [wiki](https://github.com/artur282/Caliber/wiki) for the same material in a navigable form.

**Continuum**
1. Read [`README.md`](https://github.com/artur282/Continuum#readme) — the durability problem, the CHAOS demo and the scope.
2. Read [`docs/PLAN.md`](https://github.com/artur282/Continuum/blob/main/docs/PLAN.md) — phases, tasks and acceptance criteria.
3. Read [`docs/ARCHITECTURE.md`](https://github.com/artur282/Continuum/blob/main/docs/ARCHITECTURE.md) and [`docs/DECISIONS.md`](https://github.com/artur282/Continuum/blob/main/docs/DECISIONS.md).
4. Open the [wiki](https://github.com/artur282/Continuum/wiki) for the same material in a navigable form.

## Engineering standard

These rules are the definition of done for the implementation of both projects:

1. **CI from the first commit** — lint, type check, tests and build on every push, with a real PostgreSQL service.
2. **Evidence-first README** — first screen: what it is, the 60-second demo, real metrics. Then architecture, trade-offs, review path, limitations.
3. **ADRs** in `docs/decisions/` — context, decision, alternatives, consequences.
4. **Measured metrics only** — no invented numbers, no skill bars.
5. **One-command demo** with seeded data.
6. **60-second evidence path** — every screen proves a capability.
7. **Hygiene** — no secrets, correct `.gitignore`, LICENSE, topics, single `main` branch.
8. **Learning docs in Spanish** — what was built, why, how to verify it and the questions an interviewer will ask.

## Status

| Project | Plan published | Implementation |
|---|---|---|
| [Caliber](https://github.com/artur282/Caliber) | README, roadmap, architecture, demo script, metrics plan, decision notes, wiki | **Not started** |
| [Continuum](https://github.com/artur282/Continuum) | README, roadmap, architecture, demo script, benchmark plan, decision notes, wiki | **Not started** |
| This hub | Market study, standards, plan index | Updated |

When the first implementation milestone closes, the project README gets the real numbers and this hub links to the evidence. Until then, no project is described as finished.

## Limitations

- **The repositories contain plans, not implementations.** The code will be built in phases; the plans are deliberately small and demo-first.
- **The market study is directional.** The 100-posting file contains titles, not full descriptions; the live 58-posting review adds detail but is a snapshot.
- **Zero budget.** The plans assume local embeddings and free-tier deployment only.
- **Agent-assisted planning.** The plans are written with AI agents under human direction; the learning docs will exist so every decision can be explained and defended.

## License

MIT — see [LICENSE](./LICENSE).
