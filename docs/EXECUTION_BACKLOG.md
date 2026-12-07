# Ritten Execution Backlog

Persistent ordered queue. Pick first unblocked task. Update after every task with commit/PR and actual checks.

## Status key
- [ ] Not started
- [~] In progress
- [x] Completed and verified
- [!] Blocked by owner decision or external dependency

## Phase 0 — Pivot and foundation

- [x] **P0-01 Competitive research:** HoneyBook India-first teardown saved at `docs/research/HONEYBOOK_INDIA_TEARDOWN.md`. Includes product, business, API, competitors, India requirements, MVP, schema, architecture, API, roadmap, costs, validation, verdict. Verified 2026-12-06.
- [x] **P0-02 Cloud audit:** Cloudflare account, Workers, D1, KV, Pages; Supabase project/org; GitHub owner/repos; R2 unavailable (not enabled); no Queues. Verified 2026-12-06.
- [x] **P0-03 Product pivot:** Ritten product, privacy, architecture, decisions, and master plan written. Original personal-finance product replaced. Verified 2026-12-06.
- [x] **P0-04 Inherited Scout repository audit:** fetched `levilyf/scout` history/content; audited docs, CI, migrations, auth, domain, and finance UI. Exact reuse/adapt/remove/defer map recorded in `docs/MIGRATION_MAP.md`.
- [x] **P0-05 Repository import:** Scout history imported; Ritten product direction applied on `feature/ritten-pivot`; Expo dependencies aligned (58.1.1 / expo-file-system 58.0.16); typecheck, 60 tests, Expo Doctor 20/20 passed. Package/app renamed to `ritten`; Scout branding removed.
- [x] **P0-06 Architecture ADR:** accepted Workers + D1 data plane in `docs/adr/0001-cloudflare-data-plane.md`; Supabase Auth identity only; mobile SQLite cache/outbox; KV non-authoritative; Queues/DO deferred; R2 requires owner activation.
- [x] **P1-01 Domain model:** company, membership/role, contact, inquiry, pipeline/stage, service, job types and state transitions.
- [x] **P1-02 Money/GST library:** integer paise, decimal parsing/formatting, tax split, place-of-supply, rounding tests.
- [x] **P1-03 SQLite migration:** additive company/contact/inquiry/pipeline/service/job schema; business-scoped indexes.
- [x] **P1-04 Repositories:** company, contact, inquiry, pipeline, service, job; tenant/role ownership tests.
- [x] **P1-05 Authentication pivot:** rename Scout identity/session artifacts to Ritten; keep Supabase Auth adapter; verify secure session and account isolation.
- [x] **P1-06 Navigation shell:** Home, Clients, Jobs, Calendar, More; remove personal-finance routes and screens.
- [x] **P1-07 Business setup:** legal/trade name, GSTIN, address/state, brand basics.
- [x] **P1-08 Contacts:** list, detail, add/edit, tags, consent status.
- [x] **P1-09 Pipeline:** inquiry list/stages, convert inquiry to job.
- [x] **P1-10 Services:** catalogue, tax rate, HSN/SAC, deposit.
- [x] **P1-11 Jobs:** list/detail/create/edit, stage, owner, client-visible fields.
- [ ] **P0-08 Design direction:** define Ritten visual identity independent of HoneyBook. Temporary tokens allowed; no copy of HoneyBook trade dress.
- [ ] **P0-09 CI baseline:** install, typecheck, lint, tests, format, Expo doctor, Android debug build on imported foundation.

**Phase 0 exit:** clean Ritten repository; no personal-finance/product contradiction; ADR accepted; CI baseline recorded.

## Phase 1 — Client management foundation

- [ ] **P1-01 Domain model:** company, membership/role, contact, inquiry, pipeline/stage, service, job types and state transitions.
- [ ] **P1-02 Money/GST library:** integer paise, decimal parsing/formatting, tax split, place-of-supply, rounding tests.
- [ ] **P1-03 SQLite migration:** additive company/contact/inquiry/pipeline/service/job schema; business-scoped indexes.
- [ ] **P1-04 Repositories:** company, contact, inquiry, pipeline, service, job; tenant/role ownership tests.
- [ ] **P1-05 Authentication pivot:** rename Scout identity/session artifacts to Ritten; keep Supabase Auth adapter; verify secure session and account isolation.
- [ ] **P1-06 Navigation shell:** Home, Clients, Jobs, Calendar, More; remove personal-finance routes and screens.
- [ ] **P1-07 Business setup:** legal/trade name, GSTIN, address/state, brand basics.
- [ ] **P1-08 Contacts:** list, detail, add/edit, tags, consent status.
- [ ] **P1-09 Pipeline:** inquiry list/stages, convert inquiry to job.
- [ ] **P1-10 Services:** catalogue, tax rate, HSN/SAC, deposit.
- [ ] **P1-11 Jobs:** list/detail/create/edit, stage, owner, client-visible fields.
- [x] **P1-12 Import:** contacts/services CSV import with preview and validation. Added ImportScreen with mode toggle, CSV parsing, validation preview, and import execution for contacts and services.

**Phase 1 exit:** authenticated user can configure business, client, inquiry, service, job; isolation and business rules tested.

## Phase 2 — Client documents and GST invoices

- [ ] **P2-01 Document template schema:** proposal/contract blocks, versioning, branding, client visibility.
- [ ] **P2-02 Proposal builder:** line items, discount, scope, terms, validity, tax.
- [ ] **P2-03 Proposal versioning/send:** immutable sent version; send history.
- [ ] **P2-04 Client link:** scoped token, expiry, revocation, access audit, public API contract.
- [ ] **P2-05 Client proposal page:** mobile proposal view, accept/decline, typed acceptance.
- [ ] **P2-06 Invoice schema/model:** series, numbering, issued immutability, credit/debit notes.
- [ ] **P2-07 Invoice builder:** GST fields, tax split, place of supply, sequential number allocation.
- [ ] **P2-08 Invoice PDF:** deterministic, actual invoice data, accessible text/QR only when legally valid.
- [ ] **P2-09 Invoice client page:** view invoice, requested payment action.
- [ ] **P2-10 Tax summary:** by rate, invoice, state; export.

**Phase 2 exit:** branded proposal and valid GST invoice created; client opens mobile link and accepts; issued records immutable.

## Phase 3 — Payments and follow-up

- [ ] **P3-01 Payment domain:** request, payment, allocation, refund, dispute, statuses.
- [ ] **P3-02 Manual UPI request:** UPI intent/QR, copy/share, manual reconcile, audit.
- [ ] **P3-03 Razorpay adapter:** create link/checkout, signed webhook, status, refund.
- [ ] **P3-04 Webhook hardening:** raw-body signature, timestamp, event dedupe, replay, idempotent writes.
- [ ] **P3-05 Partial payments:** allocations, invoice remainder, overpayment guard.
- [ ] **P3-06 Email adapter/templates:** proposal, invoice, payment request, reminder, receipt; safe previews.
- [ ] **P3-07 WhatsApp consent:** source/category/template version/revoke/STOP.
- [ ] **P3-08 WhatsApp adapter/templates:** utility templates, delivery status, deep links.
- [ ] **P3-09 Automation recipes:** five fixed recipes, durable runs, waits, idempotency, approval.
- [ ] **P3-10 Home dashboard:** inquiries, awaiting response, due, overdue, collected, tax, activity, failures.
- [ ] **P3-11 Reports:** outstanding, collected, overdue aging, tax summary, proposal conversion, exports.
- [ ] **P3-12 Client portal:** overview, proposal/contract, invoice/payment, files, messages, sessions.

**Phase 3 exit:** quote-to-paid pilot flow works; duplicate/replay writes safe; reminders consented and auditable.

## Phase 4 — Scheduling and integrations

- [ ] **P4-01 Availability/session types.**
- [ ] **P4-02 Public booking page.**
- [ ] **P4-03 Google Calendar adapter.**
- [ ] **P4-04 Meeting link adapter.**
- [ ] **P4-05 Zoho Books/Tally export/import.**
- [ ] **P4-06 Migration helpers from spreadsheets/accounting exports.**

## Phase 5 — Platform and ecosystem

- [ ] **P5-01 Public API:** OAuth scopes, signed webhooks, versioned contracts.
- [ ] **P5-02 Visual automation builder:** only after fixed recipe demand.
- [ ] **P5-03 Additional templates/vertical packs.**
- [ ] **P5-04 Team/multi-company plans.**
- [ ] **P5-05 E-invoice GSP integration:** IRN/QR, cancel/amend, errors.
- [ ] **P5-06 e-signature provider integration.**
- [ ] **P5-07 Native app** only if PWA/mobile app proves insufficient.

## Phase 6 — Release readiness

- [ ] **P6-01 Security review:** auth, tenant/role, public links, uploads, webhooks, secrets, logs.
- [ ] **P6-02 Privacy/legal:** notices, consent, retention, export/delete, templates reviewed.
- [ ] **P6-03 Accessibility:** screen reader, font scaling, contrast, touch, keyboard/focus.
- [ ] **P6-04 Performance:** startup, lists, local DB, sync, page speed.
- [ ] **P6-05 Reliability:** backups, restore drill, provider outage, retry/dead-letter, incident runbook.
- [ ] **P6-06 Visual QA:** Ritten reference screens, viewport-matched screenshots.
- [ ] **P6-07 Release:** domain, deployment, monitoring, legal pages, store/build pipeline, rollback.
- [ ] **P6-08 Final acceptance:** complete CI, Android build, critical end-to-end flows, known limitations.

## Current next task

**P0-07 Ritten screen inventory:** write IA and screen contracts for business setup, clients, pipeline, job workspace, proposal, invoice, payment request, client portal, automations, reports, settings.
- [ ] **P0-08 Design direction:** define Ritten visual identity independent of HoneyBook. Temporary tokens allowed; no copy of HoneyBook trade dress.
- [ ] **P0-09 CI baseline:** install, typecheck, lint, tests, format, Expo doctor, Android debug build on imported foundation.

- [ ] **P2-01 Document template schema:** proposal/contract blocks, versioning, branding, client visibility.
- [ ] **P2-02 Proposal builder:** line items, discount, scope, terms, validity, tax.
- [ ] **P2-03 Proposal versioning/send:** immutable sent version; send history.
- [ ] **P2-04 Client link:** scoped token, expiry, revocation, access audit, public API contract.
- [ ] **P2-05 Client proposal page:** mobile proposal view, accept/decline, typed acceptance.
- [ ] **P2-06 Invoice schema/model:** series, numbering, issued immutability, credit/debit notes.
- [ ] **P2-07 Invoice builder:** GST fields, tax split, place of supply, sequential number allocation.
- [ ] **P2-08 Invoice PDF:** deterministic, actual invoice data, accessible text/QR only when legally valid.
- [ ] **P2-09 Invoice client page:** view invoice, requested payment action.
- [ ] **P2-10 Tax summary:** by rate, invoice, state; export.

**Phase 2 exit:** branded proposal and valid GST invoice created; client opens mobile link and accepts; issued records immutable.

## Phase 3 — Payments and follow-up

- [ ] **P3-01 Payment domain:** request, payment, allocation, refund, dispute, statuses.
- [ ] **P3-02 Manual UPI request:** UPI intent/QR, copy/share, manual reconcile, audit.
- [ ] **P3-03 Razorpay adapter:** create link/checkout, signed webhook, status, refund.
- [ ] **P3-04 Webhook hardening:** raw-body signature, timestamp, event dedupe, replay, idempotent writes.
- [ ] **P3-05 Partial payments:** allocations, invoice remainder, overpayment guard.
- [ ] **P3-06 Email adapter/templates:** proposal, invoice, payment request, reminder, receipt; safe previews.
- [ ] **P3-07 WhatsApp consent:** source/category/template version/revoke/STOP.
- [ ] **P3-08 WhatsApp adapter/templates:** utility templates, delivery status, deep links.
- [ ] **P3-09 Automation recipes:** five fixed recipes, durable runs, waits, idempotency, approval.
- [ ] **P3-10 Home dashboard:** inquiries, awaiting response, due, overdue, collected, tax, activity, failures.
- [ ] **P3-11 Reports:** outstanding, collected, overdue aging, tax summary, proposal conversion, exports.
- [ ] **P3-12 Client portal:** overview, proposal/contract, invoice/payment, files, messages, sessions.

**Phase 3 exit:** quote-to-paid pilot flow works; duplicate/replay writes safe; reminders consented and auditable.

## Phase 4 — Scheduling and integrations

- [ ] **P4-01 Availability/session types.**
- [ ] **P4-02 Public booking page.**
- [ ] **P4-03 Google Calendar adapter.**
- [ ] **P4-04 Meeting link adapter.**
- [ ] **P4-05 Zoho Books/Tally export/import.**
- [ ] **P4-06 Migration helpers from spreadsheets/accounting exports.**

## Phase 5 — Platform and ecosystem

- [ ] **P5-01 Public API:** OAuth scopes, signed webhooks, versioned contracts.
- [ ] **P5-02 Visual automation builder:** only after fixed recipe demand.
- [ ] **P5-03 Additional templates/vertical packs.**
- [ ] **P5-04 Team/multi-company plans.**
- [ ] **P5-05 E-invoice GSP integration:** IRN/QR, cancel/amend, errors.
- [ ] **P5-06 e-signature provider integration.**
- [ ] **P5-07 Native app** only if PWA/mobile app proves insufficient.

## Phase 6 — Release readiness

- [ ] **P6-01 Security review:** auth, tenant/role, public links, uploads, webhooks, secrets, logs.
- [ ] **P6-02 Privacy/legal:** notices, consent, retention, export/delete, templates reviewed.
- [ ] **P6-03 Accessibility:** screen reader, font scaling, contrast, touch, keyboard/focus.
- [ ] **P6-04 Performance:** startup, lists, local DB, sync, page speed.
- [ ] **P6-05 Reliability:** backups, restore drill, provider outage, retry/dead-letter, incident runbook.
- [ ] **P6-06 Visual QA:** Ritten reference screens, viewport-matched screenshots.
- [ ] **P6-07 Release:** domain, deployment, monitoring, legal pages, store/build pipeline, rollback.
- [ ] **P6-08 Final acceptance:** complete CI, Android build, critical end-to-end flows, known limitations.

## Current next task

**P0-04 Inherited Scout repository audit.** Fetch `levilyf/scout`, inventory files/tests/docs, classify each module as reuse/adapt/remove/defer, write `docs/MIGRATION_MAP.md`, then import selected foundation preserving history.
