# ADR 0001 — Cloudflare data plane for Ritten

**Status:** Accepted  
**Date:** 2026-12-06  
**Decision owners:** Product owner

## Context

Ritten needs shared, multi-user business data: companies, contacts, inquiries, jobs, proposals, invoices, payments, consents, client-link access, audit events, and automation runs.

Available approved ecosystem is Cloudflare. Connected account already contains working Scout Worker + D1 deployment, Pages projects, KV namespaces, and D1 databases. Supabase remains approved for identity only.

Requirements:

- Server-side tenant/role authorization.
- Transactions for invoice issue, payment allocation, and state changes.
- Relational constraints for company-scoped records.
- Public client links without exposing internal records.
- Cheap enough for seed stage.
- Small operational surface.
- No paid vendor selected without approval.

## Options considered

### A — Workers + D1

**Advantages**

- Native Cloudflare, one ecosystem.
- Existing connected Scout Worker proves deployment path.
- D1 provides SQL, transactions, constraints, indexes.
- D1 database creation/deployment available through connected account.
- Low operational burden.

**Trade-offs**

- SQLite concurrency and feature set differ from Postgres.
- D1 migrations need disciplined discipline and backup/export procedure.
- Advanced database features (RLS, Postgres extensions, row-level triggers) unavailable.
- Tenant authorization must live in API/repository code plus constraints; no DB RLS.

### B — Workers + Supabase Postgres through Hyperdrive

**Advantages**

- Full Postgres, RLS, mature migrations, extensions.
- Supabase project already exists.
- Strong relational capabilities.

**Trade-offs**

- Violates accepted “Cloudflare-only business backend” boundary unless explicitly amended.
- Adds external database ecosystem and connection-management complexity.
- Hyperdrive availability/configuration must be verified.
- More places to secure and operate.

### C — Workers + Durable Objects

**Advantages**

- Strong per-company consistency.
- Useful later for counters, queues, or presence.

**Trade-offs**

- Complexity too high for initial CRUD/workflow product.
- Harder testing and local development.
- Not relational SQL store.

### D — Workers + KV

Rejected as source of truth: weak relational guarantees and consistency semantics.

## Decision

Use **Cloudflare Workers + D1** as hosted business data plane for first release.

- Workers: HTTP API, public client-link API, provider webhooks, scheduled automation execution.
- D1: shared business records, invoices, payments, consents, client-link tokens, audit.
- Supabase Auth: identity and session issuance only.
- Mobile SQLite: local cache/outbox and offline drafts only; never authorization source.
- KV: optional cache/non-authoritative read models later, not source of truth.
- Queues: enable when automation volume or retry isolation justifies it; initial scheduled execution uses Worker cron plus D1-backed runs.
- R2: files/object storage once owner enables product; until then no production file uploads.
- Durable Objects: defer.

### Security model

Every authenticated API request:

1. Validates Supabase bearer token through Supabase Auth.
2. Derives `user_id` from validated token.
3. Resolves company membership and role server-side.
4. Accepts only company IDs discoverable through membership; no arbitrary tenant access.
5. Adds `company_id` predicate to every query.
6. Writes audit event for sensitive mutation.

Public client-link token:

- Random 256-bit token.
- Stored only as SHA-256 hash.
- Scoped to one resource or client pack.
- `expires_at`, `revoked_at`, optional identity check.
- Grants only explicit read/action set.
- Every access logged.

### Data consistency rules

- Invoice issue, invoice number allocation, and credit note happen transactionally.
- Payment allocation and invoice status update happen transactionally.
- D1 unique constraints enforce company + financial-year + invoice number, provider reference, idempotency key.
- Issued invoice content is immutable.
- Payment/provider events are deduplicated by provider event/reference.
- Client-link token use remains auditable without exposing raw token.

### Cost and operational envelope

- Workers + D1 free/low usage should cover seed stage.
- Database/Worker costs remain usage-based; monitoring required before production.
- No annual paid service selected by this ADR.
- Supabase identity free/paid limit verification remains separate release gate.

## Consequences

### Positive

- One operational ecosystem for API/data plane.
- Existing Cloudflare deployment experience lowers delivery risk.
- Small architecture suitable for ₹0–₹10,000 bootstrap.
- Domain logic remains portable because Workers and mobile consume typed contracts.

### Negative

- Authorization code must be rigorous; no RLS safety net.
- D1 migration/backup/restore discipline required.
- SQLite semantics constrain concurrency and SQL features.
- Public client-link token infrastructure must be built correctly from start.

## Follow-up work

1. Create dedicated D1 database `ritten-app`; never reuse Scout D1 schema.
2. Add D1 migrations with constraints and indexes.
3. Implement repository/service layer before route handlers.
4. Add tenant/role/client-link authorization tests.
5. Create `ritten-api` Worker bound to `ritten-app`.
6. Verify backup/export and restore drill before production.
7. Enable Queues/R2 only through explicit owner decisions.

## Revisit triggers

- D1 concurrency/write limits threaten pilot or paid scale.
- Public client links or automation runs need Durable Object isolation.
- Production file requirements force R2 activation.
- Contractual requirement mandates Postgres/RLS.
- Supabase Auth identity limits require another identity provider.
