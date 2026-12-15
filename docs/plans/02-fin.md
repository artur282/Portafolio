# Fin — complete project plan

**Status:** Phase 1 implemented in `artur282/fin`; latest release v0.1.4 (2026-12-15). The plan below is the original product design; see the repo README, `ROADMAP.md` and `docs/evidence.md` for the shipped state.
**Working name:** Fin.
**Platforms:** web PWA + Tauri desktop + Android + VPS (Docker Compose) + CLI + MCP server.
**One-line pitch:** “Tus finanzas personales en todos tus dispositivos, con sincronización propia y una VPS que puedes levantar con un comando.”
**Primary market:** Spain/LatAm; people with accounts in EUR/USD/VES who want a private alternative to bank aggregators.

---

## 1. Problem and users

### 1.1 Problem

Personal finance is fragmented across bank apps, spreadsheets, subscription trackers and memory. People underestimate recurring spend (**89%**), forget subscriptions (**42%**), and lose track of multi-currency obligations. Bank aggregators require credentials and trust; spreadsheets do not sync across devices. The result is a monthly manual reconciliation that never becomes a system.

### 1.2 Users

| User | Context | Job to be done |
|---|---|---|
| **Multi-currency professional** | EUR/USD/VES; Spain + LatAm. | “Show me my real cashflow in one currency.” |
| **Subscription-heavy household** | Streaming, gym, software, insurance. | “What renews next, and what can I cancel?” |
| **Immigrant/student** | Sends money home; irregular income. | “Can I afford this month?” |
| **Privacy-sensitive user** | Refuses bank aggregators. | “Keep my data on my own VPS.” |
| **Power user** | Wants CLI/MCP automation. | “Script my reports and ask questions.” |

### 1.3 Non-users (v1)

- Teams/companies (no shared budgets or approvals).
- Tax filing or accounting advice.
- Users who want automatic bank synchronization (no bank APIs in v1).

---

## 2. Scope

### 2.1 In scope (v1)

- Accounts, transactions, categories/rules, subscriptions, budgets, goals, reports, cashflow forecast.
- Multi-currency EUR/USD/VES with explicit FX rates.
- CSV/PDF import; receipt capture; duplicate detection.
- Web PWA, Tauri desktop, Android, VPS Compose, CLI, MCP.
- Server-authoritative sync with offline outbox on desktop/Android.
- Optional AI gateway with per-user encrypted provider keys.
- Single-user self-hosted default; multi-user optional.

### 2.2 Out of scope (v1)

- Bank APIs/open banking.
- Tax advice, invoicing, payroll, investments, crypto portfolio.
- Shared household accounts with roles (later).
- Real-time collaborative editing (sync is device-to-server, not multi-user live).
- CRDT; the server is authoritative.

---

## 3. Functional requirements

### 3.1 Feature parity matrix

| Feature | Web | Desktop | Android |
|---|---|---|---|
| Login/register | yes | yes | yes |
| Dashboard/cashflow | yes | yes | yes |
| Accounts CRUD | yes | yes | yes |
| Transactions CRUD + filters | yes | yes | yes |
| Categories/rules | yes | yes | yes |
| Subscriptions | yes | yes | yes |
| Budgets | yes | yes | yes |
| Goals | yes | yes | yes |
| Monthly reports | yes | yes | yes |
| Forecast | yes | yes | yes |
| Ask your money (AI) | yes | yes | yes |
| CSV import | yes | yes | yes |
| PDF import | yes | yes | yes (share/open) |
| Receipt capture | upload | upload | camera |
| Sync status/manual sync | yes | yes | yes |
| Settings/AI providers | yes | yes | yes |
| Export/delete all data | yes | yes | yes |

### 3.2 Accounts

- Types: checking, savings, cash, credit card, loan, other.
- Fields: name, type, currency, institution, opening balance, archived.
- Balances are derived from transactions + opening balance; never stored as mutable truth (or stored as cache with a recompute job).

### 3.3 Transactions

- Fields: date, amount (minor units), currency, account, counterparty, description, category, tags, notes, source, external ID, transfer flag.
- Create/edit/delete; split transactions later.
- Filters: date range, account, category, amount, text, currency, tags.
- Bulk edit category/tags.
- Transfers between accounts of the same currency; FX transfer creates two legs + rate later (v1.1).
- Duplicate detection: same account + date + amount + counterparty similarity; import preview flags.

### 3.4 Categories and rules

- Hierarchical categories (parent/child).
- Rules: condition (counterparty contains, description regex, amount range, account) → category/tags.
- Rules run on import and on demand; deterministic; user can reorder.
- AI categorization is a fallback, never overriding a rule without confirmation.

### 3.5 Subscriptions

- Detected from recurring transactions: same counterparty ± amount tolerance, cadence (weekly/monthly/quarterly/yearly), next renewal, price changes.
- Status: detected, confirmed, ignored, cancelled.
- Annual cost, monthly equivalent, free-trial conversion, shared-household flag.
- Cancellation guidance: link/phone/notes; not automatic.

### 3.6 Budgets

- Period: month/quarter/year; category or total; amount in base currency.
- Rollover optional; alerts at 80%/100%; actual vs budget.
- Multi-currency: convert at the rate date; show the rate.

### 3.7 Goals

- Name, target amount, target date, linked account, contributions.
- Progress and required monthly contribution.

### 3.8 Reports and forecast

- Monthly report: income, expenses, net, top categories, top counterparties, subscriptions, budget variance.
- Cashflow forecast: recurring income/expenses + subscriptions + budgets; 1–12 months; confidence band.
- Export CSV/JSON; charts in the UI.

### 3.9 Imports

- CSV first: bank/neobank exports; column mapping; preview; duplicate detection; commit.
- PDF second: text-based PDFs via `pdfplumber`; scanned PDFs show “OCR not supported in v1”.
- Import session: file hash, mapping, row count, errors, created transactions.
- Idempotency: `import_id` + row hash; re-import does not duplicate.

### 3.10 Receipts

- Upload/camera; OCR via vision model (optional) or on-device ML Kit (Android).
- Extract merchant, date, total, currency; user confirms; create transaction.
- Store the image locally; optional attachment on the VPS (encrypted volume) — v1 can skip server storage.

### 3.11 Ask your money

- Natural-language question over the user’s data.
- The API builds a constrained query/aggregate; the model receives only the relevant rows/aggregates; the answer cites transaction/aggregate IDs.
- No invented numbers: if the data is insufficient, say so.
- Examples: “¿Cuánto gasté en comida este mes?”, “¿Qué suscripciones renuevan en enero?”, “¿Puedo ahorrar 200 € al mes?”

---

## 4. Architecture

### 4.1 Context

```
Android (Kotlin/Compose) ─┐
Tauri desktop (Rust) ─────┼── HTTPS ── FastAPI ── PostgreSQL 16
Web PWA (React) ──────────┘             │
                                        ├── sync change log
                                        ├── AI gateway (optional)
                                        ├── MCP server
                                        └── Caddy + Docker Compose (VPS)
```

### 4.2 Containers

| Container | Responsibility | Tech |
|---|---|---|
| `fin-api` | Auth, domain, sync, reports, AI gateway, MCP | Python 3.12, FastAPI, Pydantic v2, SQLAlchemy 2 async, Alembic |
| `fin-web` | Web PWA | React 19, TypeScript 5, Vite, TanStack Query, Recharts, Tailwind |
| `fin-desktop` | Desktop app + local cache/outbox | Tauri 2, Rust, React 19/TS, SQLite, keyring |
| `fin-android` | Android app + local cache/outbox | Kotlin 2.x, Compose, Hilt, Room, WorkManager, Ktor |
| `fin-cli` | API client + MCP proxy | Typer, Rich, httpx |
| PostgreSQL 16 | Canonical state + change log | Docker volume |
| Caddy | TLS/reverse proxy | Docker |
| `backup` | Nightly `pg_dump` + retention | Cron container or host timer |

### 4.3 Backend modules

```
api/
  main.py
  routes/
    auth.py
    accounts.py
    transactions.py
    categories.py
    rules.py
    subscriptions.py
    budgets.py
    goals.py
    reports.py
    imports.py
    sync.py
    ai.py
    health.py
  domain/
    money.py
    accounts.py
    transactions.py
    subscriptions.py
    budgets.py
    forecast.py
    reports.py
  sync/
    change_log.py
    push.py
    pull.py
    conflicts.py
  ai/
    providers.py
    vault.py
    tasks.py
    prompts/
  mcp/
    server.py
    tools.py
  storage/
    models.py
    repositories.py
  auth/
    passwords.py
    tokens.py
    devices.py
  config.py
```

Rules:

- Routes are thin; domain functions are pure and tested.
- Money uses `Money` value objects (minor units + currency); no floats.
- Sync is a domain service, not middleware.
- AI calls are behind an interface; the vault is isolated.
- MCP tools call the same service layer as the API; no duplicated logic.

---

## 5. Data model

### 5.1 Core tables

| Table | Key columns |
|---|---|
| `users` | `id uuid`, `email citext unique`, `password_hash`, `base_currency`, `created_at`, `deleted_at` |
| `devices` | `id uuid`, `user_id`, `name`, `platform`, `last_seen_at`, `revoked_at` |
| `refresh_tokens` | `id uuid`, `user_id`, `device_id`, `token_hash`, `expires_at`, `revoked_at` |
| `accounts` | `id uuid`, `user_id`, `name`, `type`, `currency`, `institution`, `opening_balance_minor`, `archived_at`, `version`, `updated_at`, `deleted_at` |
| `transactions` | `id uuid`, `user_id`, `account_id`, `date`, `amount_minor`, `currency`, `counterparty`, `description`, `category_id`, `notes`, `source`, `external_id`, `version`, `updated_at`, `deleted_at` |
| `categories` | `id uuid`, `user_id`, `parent_id`, `name`, `kind` (income/expense/transfer), `color`, `version`, `updated_at`, `deleted_at` |
| `rules` | `id uuid`, `user_id`, `priority`, `condition_json`, `action_json`, `enabled`, `version`, `updated_at`, `deleted_at` |
| `subscriptions` | `id uuid`, `user_id`, `merchant`, `amount_minor`, `currency`, `cadence`, `next_renewal`, `status`, `confidence`, `version`, `updated_at`, `deleted_at` |
| `budgets` | `id uuid`, `user_id`, `category_id`, `period`, `amount_minor`, `currency`, `rollover`, `version`, `updated_at`, `deleted_at` |
| `goals` | `id uuid`, `user_id`, `name`, `target_minor`, `currency`, `target_date`, `account_id`, `version`, `updated_at`, `deleted_at` |
| `fx_rates` | `id uuid`, `base`, `quote`, `rate numeric(20,8)`, `rate_date`, `source` |
| `imports` | `id uuid`, `user_id`, `file_hash`, `mapping_json`, `status`, `rows_ok`, `rows_error`, `created_at` |
| `changes` | `seq bigserial`, `user_id`, `entity`, `entity_id`, `op`, `version`, `payload jsonb`, `client_id`, `mutation_id`, `created_at` |
| `ai_provider_configs` | `id uuid`, `user_id`, `provider`, `base_url`, `model`, `encrypted_key`, `created_at`, `updated_at` |
| `audit_log` | `id uuid`, `user_id`, `action`, `entity`, `entity_id`, `metadata_json`, `created_at` |

### 5.2 Indexes and constraints

- `transactions (user_id, date desc)`, `(user_id, account_id, date)`, `(user_id, category_id, date)`.
- Unique `(account_id, external_id)` where `external_id is not null` for import dedupe.
- `changes (user_id, seq)`; unique `(user_id, mutation_id)`.
- `subscriptions (user_id, status, next_renewal)`.
- `fx_rates (base, quote, rate_date)`.
- Check constraints: `amount_minor <> 0` for transactions; `version >= 1`.

### 5.3 Money and FX

- All amounts are integer minor units; `currency` is ISO 4217.
- A report in base currency converts each transaction at the rate for its date; if no rate, the user sees a missing-rate warning.
- `fx_rates` has a `source` (`ECB`, `manual`) and `rate_date`; no implicit “today” rate for historical data.

---

## 6. Sync protocol

### 6.1 Principles

- The server is authoritative. Clients never invent a new canonical version.
- Every mutation is idempotent by `mutation_id`.
- Clients can work offline; desktop/Android keep an outbox.
- Conflict handling is explicit: the server returns the current record; the client rebases or asks the user.
- No CRDT; finance needs auditability and a deterministic resolution.

### 6.2 Mutation shape

```json
{
  "mutation_id": "uuid",
  "client_id": "uuid",
  "entity": "transaction",
  "entity_id": "uuid",
  "op": "create|update|delete",
  "base_version": 0,
  "payload": { "...": "..." }
}
```

### 6.3 Push

`POST /v1/sync/push`

```json
{
  "device_id": "uuid",
  "mutations": [ { "...": "..." } ]
}
```

Response:

```json
{
  "applied": [{"mutation_id": "uuid", "entity_id": "uuid", "version": 3}],
  "conflicts": [{
    "mutation_id": "uuid",
    "entity": "transaction",
    "entity_id": "uuid",
    "server_version": 4,
    "server_payload": { "...": "..." }
  }],
  "next_seq": 1234
}
```

Rules:

- If `mutation_id` was already applied, return the previous result (idempotent).
- If `op=create`, `base_version` must be 0; generate a new server `version=1`.
- If `op=update/delete`, `base_version` must equal the current `version`; otherwise conflict.
- On success: apply the change in a transaction, increment `version`, append to `changes`, return the new version.
- On delete: set `deleted_at`, append a tombstone change.
- Rate limit: 100 mutations per request; 10 requests/min/device.

### 6.4 Pull

`GET /v1/sync/pull?since=<seq>&limit=200`

```json
{
  "changes": [{
    "seq": 1235,
    "entity": "transaction",
    "entity_id": "uuid",
    "op": "update",
    "version": 4,
    "payload": { "...": "..." },
    "deleted_at": null
  }],
  "next_seq": 1435,
  "has_more": true
}
```

Rules:

- Filter by `user_id`; `seq > since`; order by `seq`; limit 200.
- The client applies changes in order; tombstones delete local rows.
- The client stores `last_seq` only after applying the batch.
- A fresh client starts at `since=0` and receives a snapshot + changes (or a `GET /v1/sync/bootstrap` endpoint).

### 6.5 Client outbox

- Every local mutation writes to the outbox in the same SQLite transaction as the local row.
- A sync worker sends the outbox in order; retries with exponential backoff; stops on auth/validation errors.
- On conflict, the mutation moves to a “conflicts” table; the UI shows both values and asks the user.
- On success, remove from the outbox and update the local row with the server version.

### 6.6 Sync proof

- Two clients start from the same snapshot.
- Both edit offline.
- Both push/pull.
- Assert: same final state, no duplicate transaction, one visible conflict for a stale edit, monotonic `seq`.
- A crash between local write and outbox send must not lose the mutation (SQLite transaction).

---

## 7. API

Base `/v1`.

### 7.1 Auth

| Method | Path | Purpose |
|---|---|---|
| POST | `/auth/register` | only when multi-user is enabled |
| POST | `/auth/login` | email/password → access + refresh |
| POST | `/auth/refresh` | rotate refresh token |
| POST | `/auth/logout` | revoke current device |
| GET | `/me` | profile + base currency |
| GET | `/devices` | list devices |
| DELETE | `/devices/{id}` | revoke device |

### 7.2 Domain

| Method | Path | Purpose |
|---|---|---|
| GET/POST | `/accounts` | list/create |
| GET/PATCH/DELETE | `/accounts/{id}` | read/update/delete |
| GET/POST | `/transactions` | list/create |
| GET/PATCH/DELETE | `/transactions/{id}` | read/update/delete |
| POST | `/transactions/bulk-categorize` | bulk category/tags |
| GET/POST | `/categories` | list/create |
| GET/PATCH/DELETE | `/categories/{id}` | read/update/delete |
| GET/POST | `/rules` | list/create |
| PATCH/DELETE | `/rules/{id}` | update/delete |
| GET | `/subscriptions` | detected/confirmed |
| PATCH | `/subscriptions/{id}` | confirm/ignore/cancel |
| GET/POST | `/budgets` | list/create |
| PATCH/DELETE | `/budgets/{id}` | update/delete |
| GET/POST | `/goals` | list/create |
| PATCH/DELETE | `/goals/{id}` | update/delete |
| POST | `/imports/preview` | parse + map + duplicates |
| POST | `/imports/{id}/commit` | commit |
| GET | `/imports` | history |
| GET | `/reports/monthly?month=YYYY-MM` | report |
| GET | `/forecast?months=6` | cashflow forecast |
| POST | `/sync/push` | push mutations |
| GET | `/sync/pull?since=` | pull changes |
| GET | `/sync/bootstrap` | snapshot for a new device |
| POST | `/ai/providers` | add/update provider (encrypted) |
| GET | `/ai/providers` | list (no key) |
| DELETE | `/ai/providers/{id}` | delete |
| POST | `/ai/ask` | question over data |
| POST | `/ai/categorize` | fallback categorization |
| POST | `/ai/ocr` | receipt OCR |
| GET | `/ai/health` | provider health |
| GET | `/health`, `/ready` | liveness/readiness |

### 7.3 Error codes

`invalid_input`, `unauthorized`, `forbidden`, `not_found`, `conflict`, `sync_conflict`, `import_invalid`, `ai_unavailable`, `rate_limited`, `internal_error`.

### 7.4 Pagination

Cursor-based: `?limit=50&cursor=<opaque>`; response includes `next_cursor`. Default 50, max 200.

---

## 8. Auth and security

### 8.1 Auth

- Argon2id with recommended parameters; rehash on login if needed.
- Access JWT 15 min; refresh token 30 days; rotation on refresh; reuse detection revokes the device.
- Web: refresh token in an httpOnly, Secure, SameSite=Lax cookie; access token in memory.
- Desktop/Android: refresh token in OS keyring/EncryptedSharedPreferences; access token in memory.
- Device list with revoke; “logout all devices”.
- Single-user mode: `FIN_SINGLE_USER=1`; registration disabled; admin created from env/setup token.
- Multi-user mode: registration enabled; email verification optional (v1.1).

### 8.2 Vault for AI keys

- `FIN_MASTER_KEY` (32 bytes, base64) from the environment; never committed.
- Each provider key encrypted with AES-256-GCM: `nonce || ciphertext || tag`, AAD = `user_id|provider`.
- Decrypt only in memory for the request; zeroize after use.
- Key rotation: re-encrypt all rows with the new master key; documented command.
- No key in logs, traces, error reports or backups without the master key (backups are encrypted).

### 8.3 General controls

- TLS/HSTS; CORS allow-list; CSRF for cookie flows; rate limits; login lockout.
- SSRF is not a big surface (no URL fetch), but imports reject remote paths.
- Upload limits: 10 MB CSV/PDF, 5 MB images; MIME sniffing.
- Audit log for auth, sync writes, AI provider changes, export/delete.
- Dependency scanning; SBOM; encrypted backups; restore test.

---

## 9. AI gateway

### 9.1 Tasks

| Task | Input | Output | Model |
|---|---|---|---|
| `categorize` | transaction description/counterparty/amount | category + confidence | cheap |
| `ask` | question + aggregates/rows | answer + citations | strong |
| `ocr` | receipt image | merchant/date/total/currency | vision |
| `explain_anomaly` | aggregate + baseline | explanation | cheap/medium |

### 9.2 Ask pipeline

1. Classify the question (spending, subscriptions, budget, forecast, balance).
2. Build a constrained query; never let the model write SQL.
3. Fetch the aggregates/rows; redact unnecessary PII.
4. Send the question + data + output schema to the model.
5. Validate the answer; require citations (`transaction_ids`, `aggregate_ids`).
6. If the answer has no citations or contradicts the data, return “insufficient data”.
7. UI renders the answer with a “computed” vs “AI” label and the cited rows.

### 9.3 Categorization

- Rules first; if no rule matches, AI suggests.
- The suggestion is never auto-applied without confirmation unless the user enables “auto-apply above 0.9”.
- The model sees description/counterparty/amount, not the full account.

### 9.4 OCR

- Image is re-encoded, EXIF stripped, max 5 MB.
- Vision model returns JSON; user confirms/edits before creating the transaction.
- If no provider, Android can use ML Kit on-device as a fallback.

### 9.5 Degradation

- No provider/key: AI endpoints return `ai_unavailable`; UI hides/disables AI features; core works.
- Provider failure: retry once; then typed error with a request ID.
- Cost: per-request estimated cost; daily cap configurable.

---

## 10. MCP server

Tools:

| Tool | Type | Input | Output |
|---|---|---|---|
| `list_accounts` | read | — | accounts + balances |
| `query_transactions` | read | filters | transactions + total |
| `list_subscriptions` | read | status | subscriptions |
| `budget_status` | read | month | budgets vs actual |
| `forecast_cashflow` | read | months | forecast |
| `categorize_transaction` | write | transaction_id/category | updated transaction |
| `add_transaction` | write | transaction | created transaction |

- Server in the API; `fin mcp` starts a stdio proxy using the logged-in token.
- HTTP transport optional; personal access token; audit log.
- Write tools require `--allow-write` and a confirmation in the UI/CLI.
- No tool can export the full database; `query_transactions` paginates.

---

## 11. CLI

```bash
fin login --api-url https://fin.example.com
fin accounts list
fin import statement.csv --account <id> --preview
fin import statement.csv --account <id> --commit
fin subscriptions --renewing 30d
fin report --month 2026-12
fin ask "¿Cuánto gasté en comida este mes?"
fin budget status
fin forecast --months 6
fin sync
fin mcp
fin providers add openai
```

- `--json` for automation; `--no-ai`; `--base-currency EUR`.
- Exit codes: `0` success, `2` invalid input, `3` AI unavailable, `4` sync conflict, `5` network/server.
- Tokens in the OS keyring; `fin logout` revokes the device.

---

## 12. Web app

### 12.1 Routes

`/login`, `/register` (if enabled), `/`, `/accounts`, `/transactions`, `/subscriptions`, `/budgets`, `/goals`, `/reports`, `/forecast`, `/ask`, `/imports`, `/settings`, `/settings/ai`, `/settings/devices`, `/settings/data`.

### 12.2 UX

- Dashboard: net cashflow, accounts, upcoming subscriptions, budget alerts, 6-month chart.
- Transactions: table with filters, bulk edit, inline category, import preview.
- Subscriptions: cards with annual cost, next renewal, cancel guidance.
- Ask: chat-like but with citations and “computed” labels; no fake confidence.
- Settings: base currency, AI providers (key hidden after save), devices, export/delete.
- Accessibility: keyboard, focus, contrast, responsive; PWA install.

### 12.3 State and data

- TanStack Query for server state; optimistic updates for edits with rollback on error.
- No global store unless needed; URL state for filters.
- Error boundary + request ID display.

---

## 13. Desktop (Tauri 2)

### 13.1 Architecture

- Tauri 2 + React 19/TS (same UI as web) + Rust commands.
- SQLite local cache: accounts, transactions, categories, subscriptions, budgets, goals, outbox, conflicts, `last_seq`, settings.
- `tauri-plugin-store` for non-sensitive settings; OS keyring for refresh token.
- Rust sync engine: push/pull/outbox/conflict; scheduled + manual; network state.
- Web UI uses a `DataAdapter` interface: web = HTTP; desktop = Tauri commands that read local SQLite and sync.

### 13.2 Desktop UX

- Offline banner; pending changes count; “sync now”; conflict dialog with both values.
- Native file dialogs for CSV/PDF; open output folder; export.
- Auto-update optional (signed); not required for v1.

### 13.3 Packaging

- Linux AppImage/deb first; Windows/macOS later.
- GitHub Actions matrix; signed artifacts; checksums.
- No telemetry; crash reports opt-in.

---

## 14. Android

### 14.1 Architecture

- Kotlin 2.x, Jetpack Compose, Material 3, Navigation Compose.
- Hilt for DI; Room for local DB; WorkManager for sync; Ktor client + kotlinx.serialization; DataStore; EncryptedSharedPreferences.
- MVVM: `ViewModel` → `UseCase` → `Repository` → `Room`/`Api`.
- Local DB mirrors the server entities + outbox + conflicts + `last_seq`.
- WorkManager: periodic sync (15 min minimum, battery-aware), manual sync, retry/backoff.
- Network: connectivity observer; offline banner; pending changes.

### 14.2 Screens

Onboarding/login, dashboard, accounts, transactions, transaction detail/edit, categories/rules, subscriptions, budgets, goals, reports, forecast, ask, import, receipt capture, settings, AI providers, devices, export/delete.

### 14.3 Android specifics

- CameraX + ML Kit text recognition for receipts (on-device); optional vision AI.
- CSV import via Storage Access Framework; PDF via share/open.
- Vico charts; Compose paging for transactions.
- EncryptedSharedPreferences for refresh token; biometric unlock optional (v1.1).
- APK via GitHub Releases; Play Store later (one-time 25 USD, not zero).

### 14.4 Tests

- JUnit + Turbine for ViewModels/use cases.
- Room in-memory tests; MockWebServer/Ktor MockEngine.
- Compose UI tests for critical flows.
- Sync integration test against the real API in CI (emulator or JVM with Robolectric).

---

## 15. VPS deployment

### 15.1 Compose

```yaml
services:
  db:
    image: postgres:16
    volumes: [pgdata:/var/lib/postgresql/data]
    healthcheck: pg_isready
  api:
    build: ./apps/fin-api
    env_file: .env
    depends_on: [db]
    healthcheck: /ready
  web:
    build: ./apps/fin-web
    depends_on: [api]
  caddy:
    image: caddy:2
    ports: ["80:80", "443:443"]
    volumes: [./Caddyfile:/etc/caddy/Caddyfile, caddy_data:/data]
  backup:
    image: postgres:16
    command: ["/bin/sh", "-c", "while true; do ...; sleep 86400; done"]
    volumes: [backups:/backups]
```

- `docker compose up -d`; `.env` with `DOMAIN`, `POSTGRES_PASSWORD`, `FIN_MASTER_KEY`, `JWT_SECRET`, `FIN_SINGLE_USER`.
- Caddyfile: `fin.example.com { reverse_proxy api:8000; root * /srv; file_server; try_files {path} /index.html }`.
- Migrations run in the API entrypoint; seed optional; healthchecks.
- Upgrade: pull, `docker compose build`, `docker compose up -d`; migrations; rollback documented.
- Backup: nightly `pg_dump` + retention (7 daily, 4 weekly); encrypted; restore test monthly.

### 15.2 VPS hardening

- SSH keys only; firewall 22/80/443; fail2ban optional.
- Docker rootless or non-root user; no public Postgres port.
- Secrets in `.env` with `chmod 600`; no secrets in images.
- TLS via Caddy; HSTS; secure headers.
- Log rotation; disk alerts.

---

## 16. Testing

| Layer | What |
|---|---|
| Unit | money/FX, domain rules, subscriptions, budgets, forecast |
| Integration | API + PostgreSQL; auth; sync push/pull; imports |
| Sync | two clients offline; duplicate mutation; stale version conflict; cursor monotonic |
| Contract | OpenAPI schema; generated clients; Android/desktop adapters |
| Web | Vitest + Playwright happy path |
| Desktop | Rust sync tests; Tauri command tests; SQLite migration |
| Android | JUnit, Room, MockWebServer, Compose UI, WorkManager |
| AI | mock provider; ask citation; categorization; OCR schema; no-PII |
| Load | 100 concurrent sync pushes (optional) |
| Backup | restore into a fresh Postgres; row counts match |

CI jobs: API (ruff/mypy/pytest + Postgres), web (lint/type/test/build), desktop (cargo test + build), Android (Gradle test + assemble), CLI/MCP, docs link check.

---

## 17. Milestones and acceptance

| Milestone | Deliverable | Acceptance |
|---|---|---|
| M1 | API skeleton + auth + accounts/transactions | CI green; auth tests; CRUD |
| M2 | Sync change log + push/pull | Two-client sync proof |
| M3 | Web app | Dashboard, transactions, subscriptions, reports |
| M4 | VPS Compose | `docker compose up -d` on a clean VPS; TLS; backup |
| M5 | Desktop Tauri | Offline edit + sync; conflict dialog |
| M6 | Android | Core screens + WorkManager sync |
| M7 | AI gateway | Provider CRUD; ask with citations; mock tests |
| M8 | CLI + MCP | Commands/tools documented; write confirmation |
| M9 | Reports/forecast/imports | Golden transactions; monthly report |
| M10 | Polish | 60-second demo; README; ADRs; Spanish learning docs |

Definition of done: see `00-shared-platform.md` §10 plus the sync proof and the clean-VPS deploy.

---

## 18. Risks and open questions

| Risk | Mitigation |
|---|---|
| Multi-platform scope | Web is the reference; desktop reuses UI; Android implements the same contract |
| Sync bugs | Change log + idempotency + two-client test; no CRDT |
| Conflict UX | Show both values; never silently overwrite |
| Android parity | Feature checklist; prioritize core + sync; v1.1 for extras |
| PDF parsing | CSV first; fixture per bank; preview |
| AI key vault | Master key + AES-GCM + rotation; no logs; backups encrypted |
| VPS security | Caddy TLS, firewall, non-root, no public DB, backups |
| Free-tier changes | Local Docker demo; no paid dependency |
| Timeline | 16–20 weeks; pre-flight cut; Aurea Studio first re-scope |

Open questions:

- Single-user default vs multi-user registration for the hosted demo?
- Which banks’ CSV/PDF formats are the first five fixtures?
- Do we need shared household budgets in v1 or v1.1?
- Is the web PWA offline cache required, or is online-first acceptable?
- Do we ship a signed desktop auto-updater in v1?