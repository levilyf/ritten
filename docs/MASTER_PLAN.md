# Ritten Master Plan

**Purpose:** Single project-level plan for Ritten product, engineering, design, quality, and release. Defines what to build, in what order, what not to invent, and how to prove completion.

**Project:** Ritten  
**Positioning:** India-first client operations platform for independent consultants and service studios.  
**Repository:** `levilyf/ritten`  
**Competitive target:** HoneyBook, clean-room India-first equivalent.  
**Source of truth for gaps:** `docs/research/HONEYBOOK_INDIA_TEARDOWN.md`.

## 1. Source-of-truth hierarchy

1. Explicit owner decisions in `docs/DECISIONS.md`.
2. Product, money, and privacy requirements in `docs/PRODUCT_SPEC.md` and `docs/PRIVACY_MODEL.md`.
3. Visual contract in `docs/UI_REFERENCE_SPEC.md` and `docs/DESIGN_SYSTEM.md`.
4. Technical boundaries in `docs/ARCHITECTURE.md`.
5. Execution order and status in `docs/EXECUTION_BACKLOG.md`.
6. Shared visual tokens in `docs/DESIGN_SYSTEM.md`.
7. This master plan and `AGENTS.md`.

Conflicts get recorded in `docs/DECISIONS.md`; never silently choose.

## 2. Product vision

Ritten turns fragmented service-business admin into one client flow:

> **Inquiry → proposal → contract → GST invoice → UPI payment → follow-up.**

Users see one client/job record. Clients receive one branded mobile link. Money moves through UPI-first rails. Every reminder happens where Indian businesses already talk: WhatsApp and email.

Ritten does not copy HoneyBook. It reproduces equivalent user outcomes using original data models, workflows, UI, and copy. It deliberately omits HoneyBook breadth until Ritten proves retention in one segment.

## 3. Product principles

1. **One job, one record.** Proposal, contract, invoice, payment, activity share one job.
2. **Money correctness before visuals.** Integer paise, immutable issued invoices, explicit tax splits, idempotent payment writes.
3. **Client handoff over internal complexity.** Mobile client link beats another internal dashboard.
4. **UPI first.** UPI, cards, netbanking supported; no pooled settlement until licensed and proven.
5. **GST native, not cosmetic.** GSTIN, HSN/SAC, CGST/SGST/IGST, place of supply, sequential invoice series.
6. **Consent-aware messaging.** WhatsApp opt-in, template category, STOP, delivery audit.
7. **Automation after data.** Five fixed recipes before visual workflow builder.
8. **Free tools earn trust; paid automation earns revenue.**
9. **No fake success.** Empty, loading, error, and disabled states explain what to do next.
10. **India-first without hardcoding.** INR/paise and GST defaults, but currency, tax, locale, and messaging adapters remain replaceable.

## 4. Initial segment

**Independent B2B consultants and 1–5 person service studios in Indian metros.**

Profile:

- 5–30 active clients per month.
- Engagement value ₹25,000–₹2,00,000.
- Quotes, scope, engagement terms, invoices, and follow-ups spread across Gmail, WhatsApp, Sheets, and one accounting app.
- Owner handles sales, delivery, and collections.
- Team has no dedicated operations manager.
- Turnover usually below e-invoice threshold, but B2B clients may require GSTIN on invoices.

Out of initial scope: restaurants, e-commerce sellers, clinics, legal practices, large agencies, marketplaces, lending, payroll, full accounting.

## 5. Competitive wedge

HoneyBook wins by integrating branded smart files, portal, scheduling, payments, finance, messaging, and automations. India gap:

1. WhatsApp-native lead and payment lifecycle.
2. GST and UPI as default, not plugin.
3. Client handoff designed for mobile clients.
4. Setup under 30 minutes.
5. Price around ₹999/month, not US SaaS pricing.
6. No full accounting rebuild; integrate Zoho Books/Tally.
7. Local templates and WhatsApp support.

Ritten first slice owns this wedge end-to-end. It does not attempt HoneyBook's finance marketplace, lending, templates marketplace, AI assistant, or broad automation builder.

## 6. First usable release

User can:

1. Create account and sign in.
2. Create business profile with GSTIN, logo, and brand colour.
3. Add client with phone, email, optional GSTIN.
4. Add service and price catalogue.
5. Create job with stage, service, and value.
6. Create branded proposal with line items and GST.
7. Send proposal via email/WhatsApp deep link.
8. Record client acceptance.
9. Issue GST invoice with sequential invoice number.
10. Generate UPI/payment request.
11. Mark payment received; reconcile partial/full payment.
12. Send automated invoice/payment reminders.
13. View outstanding, collected, overdue, and tax summary.
14. Export own data and delete account.

## 7. Product modules

### Foundation
- Authentication and account lifecycle.
- Business profile, branding, GST profile.
- Team roles: owner, admin, collaborator, bookkeeper.
- Navigation and route guards.
- Design system and reusable components.
- Local SQLite persistence and migrations.
- Settings, error handling, accessibility, telemetry boundaries.

### CRM and pipeline
- Contacts, tags, lead source, notes.
- Inquiry/lead lifecycle.
- Pipeline stages; one default pipeline initially.
- Kanban/list views.
- Import from CSV/Sheets.
- AI lead enrichment later; never in first slice.

### Jobs and workspace
- Job/client engagement record.
- Project type/service.
- Participants and team assignment.
- Tasks, notes, files, conversations, activity.
- Client portal link and permissions.

### Client documents
- Proposal template and versions.
- Contract template and typed acceptance initially.
- Questions/questionnaire blocks.
- Service selection.
- One branded client link combining selected blocks.
- State tracking: draft, sent, viewed, accepted, completed, expired.

### Invoicing and GST
- Invoice series per company and financial year.
- Invoice line items, discount, tax rate, tax split, place of supply.
- Credit/debit notes.
- PDF generation.
- HSN/SAC catalogue.
- E-invoice IRN/QR through certified GSP later.
- Tax summary and accounting export.

### Payments
- Razorpay Payment Link/Checkout integration.
- UPI intent/QR request.
- Manual reconciliation.
- Partial payments and allocations.
- Refund and dispute states.
- Customer-hosted gateway only; no pooled funds initially.

### Scheduling
- Availability rules.
- Session types.
- Public booking page.
- Google Calendar sync.
- Timezone correctness.
- Meeting links optional.

### Messaging and automations
- Email transactional templates.
- WhatsApp opt-in ledger.
- WhatsApp utility templates and delivery status.
- Inbox/activity.
- Five fixed recipes:
  1. Proposal sent.
  2. Invoice sent.
  3. Invoice overdue.
  4. Payment received.
  5. Session reminder.
- Approval step for reminders requiring review.

### Finance and reporting
- Outstanding/paid/overdue dashboard.
- Tax summary.
- Project/job margin when costs enter later.
- Zoho Books/Tally export/integration.
- No full ledger in Ritten.

### Platform and account
- Notifications and safe previews.
- Privacy, consent, sessions.
- Currency/tax/locale settings.
- Data export, account deletion, retention.
- Help, feedback, legal pages.
- Offline, loading, empty, error, session-expired states.

## 8. Navigation baseline

Authenticated desktop/web shell:

- **Home** — today’s priorities, money due, recent activity.
- **Clients** — contacts, inquiries, pipeline.
- **Jobs** — engagements and client workspaces.
- **Calendar**
- **More** — templates, automations, integrations, settings, support.

Client-facing link is separate, responsive, mobile-first, and never exposes internal navigation.

## 9. Delivery phases

### Phase 0 — Repository and requirements pivot
- Audit inherited Scout repository and existing cloud accounts.
- Replace product documents while preserving valid technical constraints.
- Define Ritten domain model, navigation, API contracts, threat model.
- Establish backlog, decision register, progress log.
- Move or reuse code only where domain still fits.

**Exit:** repository understood; docs consistent; no personal-finance/product contradiction; baseline checks recorded.

### Phase 1 — Client management foundation
- Rename app/package/identity from Scout to Ritten.
- Remove or quarantine personal-finance-only screens and domain code.
- Add business profile, contacts, pipeline, jobs, services.
- Extend SQLite migrations additively.
- Add tests for ownership, money, GST, state transitions.

**Exit:** app builds; authenticated user can manage business, contact, job; isolation tested.

### Phase 2 — Client documents and GST invoices
- Proposal templates and versions.
- Client link.
- Acceptance.
- GST invoice and PDF.
- Sequential invoice series.
- Tax summary.

**Exit:** user creates branded proposal and valid GST invoice; client can open and accept on mobile.

### Phase 3 — Payments and follow-up
- Razorpay links and webhooks.
- Manual UPI reconciliation.
- Payment allocations.
- Consent-aware WhatsApp/email reminders.
- Five fixed automations.
- Home money dashboard and outstanding reports.

**Exit:** complete quote-to-paid flow works in pilot; webhook replay and duplicate writes safe.

### Phase 4 — Scheduling and integrations
- Calendar/session types.
- Google Calendar.
- Tally/Zoho export.
- Import and migration helpers.

### Phase 5 — Public API and automation builder
- Scoped OAuth API.
- Signed webhooks.
- Visual workflow builder only after fixed recipe demand.

### Phase 6 — Release readiness
- Security, privacy, accessibility, performance.
- Restore/recovery, rate limits, abuse controls.
- Production config, domain, monitoring, legal pages.
- Release checklist.

## 10. Architecture baseline

Retain from Scout:

- Android-first Expo/React Native/TypeScript.
- Mandatory Supabase Auth identity.
- Local-first SQLite device source of truth for local actions.
- Cloudflare-only backend ecosystem.
- Integer minor units for money.
- GitHub Actions CI and Android APK workflow.
- Strict TypeScript, Vitest, synthetic fixtures.

Change:

- Product domain: contacts, inquiries, jobs, documents, invoices, payments, bookings.
- Business/company tenancy replaces personal-account finance tenancy.
- Tax engine adds GST line-item validation.
- Client-safe projections replace direct shared-record exposure.
- Cloudflare Workers API becomes primary remote source of truth for client workflows; local SQLite becomes offline cache/outbox, not final truth for shared client data.

## 11. Definition of done

Task done only when:

- Requirements and acceptance criteria satisfied.
- Implementation follows architecture and design conventions.
- No unrelated behavior changed.
- Typecheck, lint, relevant tests, formatting run.
- UI changes have screenshots and comparison where applicable.
- Error, loading, empty, disabled, and offline states handled.
- Accessibility and privacy implications checked.
- Docs, decision register, backlog, progress updated.
- Exact commands/results and remaining issues reported.

“Code written” is not “done.”

## 12. Non-goals and prohibited shortcuts

Until explicitly approved, do not:

- Copy HoneyBook code, brand, protected assets, copy, or visual trade dress.
- Build full accounting ledger, payroll, lending, marketplace, insurance, or investment.
- Pool or custody customer funds.
- Send WhatsApp marketing by default.
- Request WhatsApp opt-in without recording consent.
- Issue e-invoice IRN without certified GSP path.
- Treat proposal as legally binding without reviewed templates.
- Build public API, workflow builder, native app, or multi-company support before core flow retains.
- Use floating-point money.
- Present synthetic/demo data as live.
- Use production customer data during development.
- Claim legal, tax, security, production, or pixel-perfect status without evidence.

## 13. Owner approval gates

Ask only when decision is material, hard to reverse, affects privacy/security, changes architecture/data ownership, incurs cost, changes product promise, or is destructive:

- Supabase production OAuth/email config.
- Exact Cloudflare services and hosted data layout.
- Razorpay account and live payment activation.
- WhatsApp Business account, BSP, templates, and spend.
- Certified GSP/e-invoice provider.
- Legal templates and tax practitioner review.
- Domain purchase and production release.
- Data retention/deletion policy.
- Paid plan pricing and refund terms.
- Additional vendor (email, SMS, analytics, error tracking, AI).

Routine reversible implementation choices made independently and recorded.

## 14. Agent default behavior

- Work from ordered backlog.
- Pick first unblocked task; do not ask owner what to do next.
- Read relevant requirements before coding.
- Make small, coherent commits.
- Keep main buildable.
- Update task status and progress after each task.
- Never fabricate test, backend, visual, legal, or deployment results.
