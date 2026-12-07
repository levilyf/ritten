# Ritten Architecture Blueprint

**Status:** Product and privacy requirements accepted. Exact hosted-data split remains open (O-001/O-002).

## 1. Approved constraints

- Android-first Expo / React Native / TypeScript.
- Strict TypeScript.
- Mandatory authentication: email/password and Google through Supabase Auth.
- No guest access to internal business data.
- Client links scoped, expiring, revocable.
- Cloudflare is backend ecosystem.
- Supabase Auth identity only; business data hosted under approved Cloudflare architecture.
- Integer minor units for money; INR uses paise.
- GST-native invoice and payment rules.
- Clean-room implementation.
- Synthetic fixtures only during development.

These constraints do not approve a specific D1/Postgres split, provider, or production deployment.

## 2. System boundaries

### Mobile application

- UI/navigation.
- Supabase Auth adapter.
- SQLite cache/outbox for offline-capable local actions.
- Domain calculations/validation.
- Provider adapters for payment, messaging, calendar, e-invoice.
- Client-link rendering.
- Consent capture and display.
- Never stores raw provider secrets or trusts local state for authorization.

### Domain layer

Pure TypeScript, provider-independent:

- Company, membership, role.
- Contact, inquiry, consent.
- Service, pipeline, job.
- Proposal, contract, document/version/state.
- Invoice, line item, tax split, state.
- Payment, allocation, refund, dispute.
- Booking, availability.
- Automation recipe/run.
- Money, GST calculations, validation, idempotency.

### SQLite local data layer

- Versioned migrations.
- Repository per domain.
- Business/role-scoped queries.
- Client-safe projections.
- Outbox for offline mutations.
- Local cache metadata for remote sync.
- Account/business partitioning.
- Signed-out purge and account deletion.

### Cloudflare remote boundary

Potential responsibilities:

- Public client-link API and routing.
- Authenticated business API.
- Server authorization.
- Remote source of truth for shared client data.
- Durable business data, documents, audit, consents, automation runs.
- Webhook ingress and provider adapters.
- Scheduled reminders.
- File storage/signed access.
- Email/WhatsApp/payment/e-invoice integrations.
- Rate limiting and abuse controls.
- Public API later.

Exact service selection open. Prefer boring, verifiable primitives over premature distributed design.

### Sync engine

Separate subsystem, not hidden in screens.

Requirements:

- Stable client-generated IDs.
- Per-business sync namespace.
- Outbox for local mutations.
- Bounded exponential backoff with jitter.
- Idempotency keys for remote writes.
- Version/revision metadata.
- Explicit conflict policy per entity.
- Tombstones for deletion.
- Server authorization for all remote operations.
- Offline drafts remain local until acknowledged.
- Money/permission changes never use blind last-write-wins.
- Sign-out/business switch prevents cross-tenant queue leakage.

## 3. Proposed workspace

```text
app/                         Expo / React Native app
packages/
  domain/                    pure types, GST, money, state machines
  validation/                shared schemas
  api-contracts/             request/response types
  sync/                      outbox, protocol, conflict handling
  ui/                        shared primitives
functions/
  api/                       Cloudflare Worker API
  webhooks/                  provider ingress
  jobs/                      reminders/automation execution
  migrations/                hosted DB migrations
docs/
  screens/                   Ritten screen contracts
  research/                  competitive/product research
```

Introduce package only when real dependency boundary exists. One app package is acceptable until boundaries justify split.

## 4. Domain model

### Company/business

- id, owner_user_id, legal_name, display_name, gstin, address, state_code.
- brand_json, default_currency, default_tax_profile_id.
- invoice_series configuration.
- created_at, updated_at.

### Membership

- company_id, user_id, role, status, invited_by, timestamps.

### Contact

- id, company_id, name, email, phone, gstin, address, state_code.
- tags, source, notes.
- consent references not embedded ad hoc.
- timestamps, archived_at.

### Inquiry

- id, company_id, contact_id, stage_id, source, subject, notes, value_minor, currency.
- converted_job_id.
- timestamps, archived_at.

### Pipeline and stage

- pipeline: id, company_id, name, is_default.
- stage: id, pipeline_id, name, position, probability, category.

### Service

- id, company_id, name, description, unit, default_price_minor, currency.
- tax_rate, tax_type, hsn_sac, deposit_percentage.
- active/archived, timestamps.

### Job

- id, company_id, contact_id, stage_id, service_id, title.
- value_minor, currency, due_at, timezone, status.
- client_visible_fields.
- timestamps, archived_at/cancelled_at.

### Document and version

- document: id, company_id, job_id, type, status, current_version_id, expiry_at.
- version: id, document_id, version, content_json, render_path, content_hash, template_version.
- response: id, version_id, field_key, value_json, actor, accepted_at, ip/user agent metadata.

Issued/sent versions immutable.

### Invoice

- id, company_id, job_id, number, financial_year, issue_date.
- status, currency, subtotal_minor, discount_minor, tax_minor, total_minor.
- recipient_gstin, place_of_supply, state_code, reverse_charge.
- issued_at, cancelled_at, credit_note_for_id.
- immutable after issue except explicit state transitions and linked notes.

### Invoice line item

- id, invoice_id, service_id, description, hsn_sac, quantity, unit.
- rate_minor, taxable_value_minor, tax_rate, tax_type, cgst_minor, sgst_minor, igst_minor, total_minor.

### Payment request and payment

- payment_request: id, company_id, invoice_id, job_id, amount_minor, due_at, provider, provider_ref, status.
- payment: id, company_id, provider, provider_ref, method, status, amount_minor, received_at.
- allocation: payment_id, invoice_id, amount_minor.
- refund/dispute represented explicitly, never by editing original amount.

### Booking

- id, company_id, job_id, host_user_id, session_type_id, starts_at, ends_at, timezone, status, meeting_url.

### Consent

- id, company_id, contact_id, channel, category, source, captured_at, revoked_at, evidence_ref.

### Activity/audit

- id, company_id, job_id, actor_id, event_type, entity_type, entity_id, metadata_json, created_at.
- Sensitive events immutable.

### Automation

- recipe: id, company_id, recipe_key, enabled, config_json.
- run: id, recipe_id, job_id, status, next_run_at, attempts, last_error, idempotency_key.
- step execution records retained.

### Files

- id, company_id, job_id, storage_key, mime, bytes, scan_status, uploaded_by, expires_at.

### Outbox/idempotency

- outbox_event: id, company_id, type, payload_json, status, available_at, attempts.
- idempotency_record: company_id, key, request_hash, response_status, response_json, expires_at.

## 5. Money and tax rules

- All amounts integer minor units.
- Parse/format decimal-safe.
- Currency explicit.
- No summing different currencies without explicit rate/source/timestamp.
- Issued invoice snapshots rate, taxable value, tax components, and place-of-supply.
- Tax amount computed from stored integer rate basis or tax component fields with deterministic rounding.
- Intra-state versus inter-state determined from supplier place and place of supply.
- Credit/debit notes reference issued invoice.
- Invoice number unique within company and financial year.
- Payment allocation cannot exceed payment or invoice remainder.
- Pending/processing/overdue states do not mutate issued totals.
- Tests cover rounding boundaries, GST splits, invoice numbering, partial payments, refunds, currency mismatch.

## 6. API design

### Internal authenticated API

`/api/v1` JSON API. Session auth for app, service auth for workers.

```text
GET    /companies/current
PATCH  /companies/current
GET    /companies/current/members
POST   /companies/current/members

GET    /contacts
POST   /contacts
GET    /contacts/{id}
PATCH  /contacts/{id}

GET    /inquiries
POST   /inquiries
PATCH  /inquiries/{id}

GET    /services
POST   /services
PATCH  /services/{id}

GET    /jobs
POST   /jobs
GET    /jobs/{id}
PATCH  /jobs/{id}
POST   /jobs/{id}/stage

GET    /documents
POST   /documents
POST   /documents/{id}/send
POST   /documents/{id}/accept
POST   /documents/{id}/view
GET    /documents/{id}/versions

GET    /invoices
POST   /invoices
GET    /invoices/{id}
POST   /invoices/{id}/issue
POST   /invoices/{id}/credit-note
POST   /invoices/{id}/payment-request

GET    /payments
POST   /payments/{id}/reconcile
GET    /payments/{id}/allocations
POST   /payments/{id}/allocations

GET    /consents
POST   /consents
POST   /consents/{id}/revoke

GET    /availability
GET    /bookings
POST   /bookings

GET    /automation-recipes
PATCH  /automation-recipes/{id}
GET    /automation-runs

GET    /reports/outstanding
GET    /reports/tax-summary

POST   /webhooks/razorpay
POST   /webhooks/whatsapp
POST   /webhooks/calendar
```

### Public client-link API

```text
GET    /c/{token}
POST   /c/{token}/accept
POST   /c/{token}/questions
POST   /c/{token}/files
POST   /c/{token}/pay
```

Every public route checks token scope, expiry, revocation, and allowed action.

### Conventions

- `Idempotency-Key` on create/issue/payment/action writes.
- Cursor pagination; stable `(created_at,id)` ordering.
- Error envelope: type, title, status, code, detail, field_errors, request_id.
- Optimistic concurrency via version.
- Money integer paise plus currency.
- Time UTC plus business timezone.
- Filtering uses allowlist and rejects unknown filters.
- Audit actor/request ID/before-after for sensitive changes.
- Webhooks verify raw-body signature, timestamp, event ID dedupe.

## 7. Hosted-data options to evaluate

| Option | Strength | Cost/risk |
|---|---|---|
| Workers + D1 | Native Cloudflare, simple SQL, low ops | SQLite semantics; fewer advanced Postgres features; ecosystem limits |
| Workers + external Postgres via Hyperdrive | Full Postgres/RLS, mature | Adds database ecosystem; connection/ops; owner approval needed |
| Workers + Durable Objects | Strong consistency for per-business coordination | More complex; cost at scale; unnecessary for CRUD-first |
| Workers + KV | Edge cache/read models | Not source of truth; consistency weak |

Recommendation to evaluate first: **Workers API + one relational hosted database + object storage + Queue + Cron**, with exact relational target decided by O-001. Do not split business data across D1, KV, and Durable Objects without proven need.

## 8. Payment and messaging architecture

### Payment adapter

- `createPaymentRequest`, `getPaymentStatus`, `verifyWebhook`, `createRefund`.
- Razorpay implementation behind adapter.
- Manual reconciliation path works without provider.
- Provider reference unique per company.
- Webhook event IDs deduplicated.

### Messaging adapter

- `sendTemplate`, `sendEmail`, `getDeliveryStatus`.
- Consent checked before send.
- Template version recorded.
- Utility category default.
- Provider errors isolated and retried.

### Automation runner

- Recipes compile to ordered steps.
- Durable run state.
- Wait until timestamp/event.
- Idempotent external side effect.
- Bounded retry.
- Approval step support.
- Failure visible to owner.

## 9. Auth boundaries

- Supabase Auth adapter.
- No fake production auth.
- Backend verifies Supabase JWT and claims.
- API derives company membership from server session, never accepts arbitrary company_id from client without authorization.
- Public client tokens stored hashed, scoped, revocable.
- Sensitive routes rate-limited.

## 10. Security/privacy boundaries

- Private default.
- Server validates company, role, ownership, visibility.
- Every query business-scoped.
- Least privilege service credentials.
- TLS and encrypted provider credentials.
- No client/payment/document bodies in logs.
- Synthetic fixtures only.
- Retention and deletion before production.
- Public links non-enumerable, scoped, expiring.

## 11. Testing architecture

- Pure unit tests: money, GST, state transitions, permissions, idempotency, allocations.
- Repository/migration tests.
- API authorization and tenant-isolation tests.
- Webhook replay/duplicate tests.
- Public-link scope/expiry/revocation tests.
- Automation runner tests.
- React Native component/navigation tests.
- Android end-to-end critical journey tests.
- Screenshot regression tests for Ritten screens when reference exists.

No real credentials, client data, payment data, or WhatsApp content in fixtures.

## 12. ADR gates

Create/update ADRs before:

- Selecting exact hosted relational database and Cloudflare service split.
- Defining local/remote sync conflict policy.
- Activating Razorpay live payments.
- Activating WhatsApp Business messaging.
- Selecting GSP/e-invoice provider.
- Public API launch.
- Production deployment and domain.
- Adding new analytics/AI vendor.
- Destructive schema/data operations.
