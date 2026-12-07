# Ritten

Ritten is a clean-room, India-first client operations platform for independent consultants and service studios.

This repository starts from the HoneyBook competitive teardown in `docs/research/HONEYBOOK_INDIA_TEARDOWN.md`. It will not copy HoneyBook source code, trademarks, protected assets, or visual trade dress.

**Technical foundation inherited from Scout:** Android-first Expo/React Native, local-first SQLite, Cloudflare-only backend, Supabase Auth (email/password + Google), integer-paise money, Expo/React Native/TypeScript, GitHub Actions CI + Android APK builds.

## Current milestone (Phase 0 → 3)

Build the first vertical slice: **lead → proposal → GST invoice → UPI payment request → WhatsApp/email follow-up** for independent consultants and service studios.

Reusing Scout's technical foundation (SQLite, Cloudflare, Supabase Auth, Expo/React Native, CI). Pivoting product from personal finance → client management (proposals, contracts, GST invoices, UPI payments, client portal, WhatsApp follow-up).

## Key documentation

- `docs/MASTER_PLAN.md` — delivery phases, constraints, approval gates
- `docs/DECISIONS.md` — accepted decisions, open gates, prohibited shortcuts
- `docs/EXECUTION_BACKLOG.md` — ordered task queue for autonomous agents
- `docs/ARCHITECTURE.md` — system boundaries, sync protocol, money rules, auth boundaries
- `docs/DESIGN_SYSTEM.md` + `docs/UI_REFERENCE_SPEC.md` — visual contract (15-screen reference)
- `docs/PRODUCT_SPEC.md` + `docs/PRIVACY_MODEL.md` — product & privacy requirements
- `docs/research/HONEYBOOK_INDIA_TEARDOWN.md` — competitive teardown (source of truth for gaps)

## Autonomous agent workflow

Read `docs/AGENT_WORKFLOW.md` first. Pick the first unblocked task from `docs/EXECUTION_BACKLOG.md`. Do not ask what to do next when backlog has unblocked tasks.
