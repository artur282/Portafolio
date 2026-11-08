# Portfolio v2 — plan index

> **Status: plan stage.** The two projects are documented in their own public repositories. There is no implementation code yet. This file is the hub-level index; the detailed plans live in each repository.

**Goal:** two backend projects that a reviewer can understand in **60 seconds** and that can be implemented in small, verifiable phases.

**Budget:** 0 €. Local embeddings and free-tier deployment only.

**Rule:** a number is published only when it is measured.

---

## 1. The two repositories

| # | Project | Repository | Plan | Wiki | Market |
|---|---|---|---|---|---|
| **A** | **Caliber** | [artur282/Caliber](https://github.com/artur282/Caliber) | [docs/PLAN.md](https://github.com/artur282/Caliber/blob/main/docs/PLAN.md) | [wiki](https://github.com/artur282/Caliber/wiki) | Spain: Python 26.5%, AI/LLM 11% |
| **B** | **Continuum** | [artur282/Continuum](https://github.com/artur282/Continuum) | [docs/PLAN.md](https://github.com/artur282/Continuum/blob/main/docs/PLAN.md) | [wiki](https://github.com/artur282/Continuum/wiki) | Spain: Rust 15%; CH/DE: 70.6% |

The two projects are independent: no shared runtime, no shared database, no coupling.

## 2. What each repository contains

Both repositories were created with the same plan-stage contract:

- `README.md` — problem, 60-second demo, scope, non-goals, stack, milestones, evidence contract and limitations.
- `docs/PLAN.md` — phases, tasks, acceptance criteria, test strategy and risks.
- `docs/ARCHITECTURE.md` — planned components, data model and failure modes.
- `docs/DEMO.md` — the exact 60-second script.
- `docs/METRICS.md` — what will be measured, how and what will never be published.
- `docs/DECISIONS.md` — the decisions to turn into ADRs during implementation.
- `ROADMAP.md` — milestones from plan to evidence.
- `LICENSE` and `.gitignore`.
- A GitHub wiki with Home, Plan, Architecture, Demo, Metrics and FAQ.
- A repository description and topics.

## 3. Plan-stage definition of done

- [x] Caliber repository created and public.
- [x] Continuum repository created and public.
- [x] README, plan, architecture, demo, metrics, decisions and roadmap in both.
- [x] Wiki created with six pages in both.
- [x] Description and topics in both.
- [x] Portfolio hub links to both.
- [ ] Owner review of the plans.
- [ ] First implementation milestone.

## 4. Implementation order (after approval)

Each project follows its own `docs/PLAN.md`. The hub does not duplicate the task lists.

- **Caliber:** skeleton → corpus and golden set → retrievers → metrics → experiment API and UI → evidence.
- **Continuum:** skeleton → journal → workflow and engine → exactly-once → recovery and chaos → demo and benchmark.

The first code commit should not happen until the plan is approved. The first milestone is not a demo; it is a green CI with a health endpoint.

## 5. Risks

| Risk | Mitigation |
|---|---|
| Scope creep | The non-goals are explicit in each repository; the demo is the acceptance test |
| Plans become fiction | Every phase has an exit criterion and a test; no metric is published early |
| Two projects compete for time | They are independent; Caliber targets Spain, Continuum targets CH/DE |
| The hub duplicates the plans | The hub links; the repositories are the source of truth |
| The reviewer cannot see the value in minutes | README first screen + 60-second demo script + wiki |

## 6. What changed in November 2026

The previous Caliber/Continuum folders contained plans for 55 tasks that were never started. They were retired. The new plan is smaller, demo-first and split into two public repositories. The built prototypes from the previous iteration were removed from the portfolio; they are not part of the published evidence.
