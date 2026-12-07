# Ritten Product Specification

**Status:** Product discovery baseline. Explicit owner decisions marked **Accepted**. Proposed details subject to validation.

## 1. Product thesis

Ritten helps independent consultants and service studios manage client work and collect money without rebuilding proposals, GST invoices, payment requests, and reminders across WhatsApp, Gmail, Sheets, and accounting software.

User outcome:

> **Inquiry → proposal → contract → GST invoice → UPI payment → follow-up.**

## 2. Accepted product decisions

- Working product name is Ritten.
- Initial segment: independent B2B consultants and 1–5 person service studios.
- First vertical slice covers lead through follow-up.
- Clean-room implementation; no HoneyBook source or brand copying.
- Android-first Expo/React Native.
- Mandatory email/password and Google sign-in.
- GST-native invoicing.
- UPI-first payments.
- Consent-aware WhatsApp.
- Five fixed automation recipes before visual workflow builder.
- No full accounting rebuild.
- Typed proposal acceptance initially; legal e-signature not implied.

## 3. Tenancy and roles

### Business (company)

- Name, legal name, GSTIN, address, state code.
- Brand: logo, primary colour, custom domain later.
- Invoice series and service catalogue.
- Payment account configuration.
- Default tax/place-of-supply profile.
- Membership, plan, limits.

### Roles

| Role | Capabilities |
|---|---|
| Owner | Billing, membership, destructive actions, full business access |
| Admin | Team, templates, integrations, all client data except ownership transfer |
| Collaborator | Assigned jobs, clients needed for work, proposals/invoices they own |
| Bookkeeper | Read-only client/job/financial data plus exports; no marketing edits |

Authorization enforced server-side. Role checks never live only in UI.

## 4. Contact and inquiry lifecycle

### Contact

- Name, email, phone.
- Optional GSTIN.
- Address and state code.
- Tags, source, notes.
- Total billed, collected, outstanding, last activity.
- Consent records per channel.

### Inquiry states

```text
new → contacted → qualified → proposal_sent → won
                  ↘ lost
```

Rules:

- Inquiry can become job without losing original source.
- Duplicate contact/inquiry detection by normalized phone/email, surfaced not silently merged.
- Archived inquiry remains exportable.
- Consent absent blocks WhatsApp; email unaffected.

## 5. Services and price catalogue

- Service name, description, unit, default price, tax rate, HSN/SAC.
- Optional deposit percentage and milestone/payment schedule.
- Active/archived.
- Service used by proposal, invoice, and booking.
- Prices stored in paise; tax split computed and snapshotted on issued document.

## 6. Pipeline and jobs

### Pipeline

- One default pipeline initially.
- Stages: New inquiry, Qualified, Proposal sent, Won, Lost.
- Stage names and positions editable.
- Drag/drop later; list/filter sufficient initially.

### Job

Job represents one client engagement and is central record.

- Title, client, pipeline stage.
- Service/project type.
- Value/currency, due date.
- Owner and collaborators.
- Status: active, completed, cancelled.
- Client portal visibility controls.
- Related documents, invoices, payments, tasks, files, notes, activity.

Rules:

- One job may have multiple proposals and invoices.
- Deleting issued invoice prohibited; use credit/debit note.
- Cancelling job does not delete financial records.
- Job value is expected amount, not ledger balance.

## 7. Client documents

### Proposal

- Title, client, service, line items, quantity, rate, discount.
- Currency, tax details, subtotal, tax, total.
- Scope, deliverables, exclusions, validity, terms.
- Brand styling.
- Versioning: each send creates immutable version.
- States: draft, sent, viewed, accepted, declined, expired.
- Acceptance captures actor, timestamp, version, and consent text.
- Typed acceptance is not legal e-signature.

### Contract

- Similar template/version model.
- Review disclosure.
- Signature provider or typed acceptance only when selected.
- Contract and proposal may be separate documents or proposal embeds accepted terms.

### Client pack

One client-facing URL can include:

- Proposal.
- Contract.
- Questions.
- Service selection.
- Invoice/payment request.
- Files and status.

Rule: client link exposes only explicitly shared blocks and fields. Internal notes, pipeline, margin, automation, and team data never appear.

## 8. GST invoicing

### Tax invoice fields

Required by GST rules and Ritten model:

- Supplier legal name, address, GSTIN.
- Consecutive invoice number unique within financial year.
- Issue date.
- Recipient name/address/GSTIN or UIN when registered.
- Unregistered recipient address and state when taxable supply ≥ ₹50,000.
- Place of supply and state code.
- HSN/SAC.
- Description, quantity, unit.
- Total value, taxable value, discount/abatement.
- CGST/SGST/IGST/UT tax rate and amount.
- Reverse-charge flag.
- Signature/authorized signatory.

### Invoice states

```text
draft → issued → partially_paid → paid
         ↘ overdue
         ↘ credit_note / cancelled
```

Rules:

- Issued invoice immutable.
- Credit/debit notes reference issued invoice.
- Invoice number cannot be reused after cancellation.
- Same invoice number rejected.
- Tax values snapshotted; later tax-rate changes do not rewrite issued invoices.
- Inter-state supply uses IGST; intra-state uses CGST+SGST based on place-of-supply logic.
- E-invoice IRN/QR deferred to certified GSP path; Ritten must not pretend to issue legal IRN without it.
- PDF generation uses actual data, not screenshot.

## 9. Payments and collection

### Payment request

- Invoice or standalone request.
- Amount due, due date, note.
- UPI intent/QR or Razorpay Payment Link/Checkout.
- Gateway fee shown transparently or customer pays direct.
- Request can be sent through email, WhatsApp link, client pack, or manually copied.

### Payment states

```text
created → pending → paid | failed | expired
                ↘ partially_paid
paid → refunded | disputed
```

Rules:

- Provider webhook is source for gateway state.
- Manual reconciliation allowed with actor/audit.
- Partial payment allocates to invoice explicitly.
- Duplicate webhook/payment write is idempotent.
- Customer funds not pooled/custodied by Ritten initially.
- Refund and dispute handled as explicit states, not edited amount.
- Payment amount integer paise.

## 10. Scheduling

- Availability rules with timezone.
- Session types with duration, location, price/deposit.
- Public booking page.
- Booking creates/links job when needed.
- Google Calendar sync later phase.
- Meeting link optional; Zoom/Calendar provider adapter.
- Session reminder automation after fixed recipes proven.

## 11. Messaging and consent

### Email

Transactional templates for proposal, invoice, payment request, reminder, receipt.
No marketing in transactional template.

### WhatsApp

- Opt-in source, timestamp, category, template version.
- Default category: utility for transactional reminders.
- Approved template required outside 24-hour service window.
- STOP suppression.
- Delivery receipts and failure states.
- Sensitive contract/invoice content sent as deep link, not directly in message, unless policy and user choice allow.
- Marketing campaigns excluded from first release.

## 12. Automations

### Fixed recipes

1. **Proposal sent:** send proposal email/WhatsApp link; notify team.
2. **Invoice sent:** send invoice email/WhatsApp link; schedule due-date reminder.
3. **Invoice overdue:** send reminder; optional approval before send.
4. **Payment received:** send receipt; update job/activity.
5. **Session reminder:** send reminder before session.

### Automation run

- Trigger, steps, waits, conditions, status, attempts, last error.
- Idempotent external side effects.
- Manual run/retry for failed recipe.
- Templates update future runs; active run records exact template version.

Visual builder and arbitrary third-party actions deferred until demand proven.

## 13. Dashboard and navigation

### Main navigation

- **Home** — action queue, money due, recent activity.
- **Clients** — contacts, inquiries, pipeline.
- **Jobs** — engagements and workspaces.
- **Calendar**
- **More** — templates, automations, integrations, settings, support.

### Home widgets

- New inquiries.
- Awaiting client response.
- Invoices due this week.
- Overdue invoices.
- Payments received this month.
- Tax collected summary.
- Recent activity.
- Automation failures.

## 14. Client portal

Tabs:

- Overview.
- Proposal/contract.
- Invoice/payment.
- Files.
- Messages.
- Sessions.

Actions:

- Accept proposal.
- Answer questions.
- Upload files.
- Pay invoice.
- Reschedule/cancel session when enabled.
- Download invoice/receipt.

Never expose internal notes, pipeline, margin, internal tasks, team permissions, or automation internals.

## 15. Job workspace

- Header: client, service, stage, value, due date.
- Tabs: Activity, Proposal, Contract, Invoice, Payment, Task, File, Note.
- Activity feed records sends, views, acceptance, payment, signature, and status changes.
- Client participants and team participants separated.
- Every visible control has real behavior or explicit unavailable state.

## 16. Reports

- Outstanding by client/job.
- Collected this month.
- Overdue aging.
- GST summary by rate and invoice.
- Proposal conversion.
- Payment method split.
- CSV/PDF export.
- No tax filing or full accounting.

## 17. Data export and account deletion

- Export includes company, clients, jobs, documents, invoices, payments, activity, consents.
- JSON for machine-readable, ZIP/CSV for practical use.
- Account deletion has impact summary, re-authentication, confirmation, async status, and retention statement.
- Delete user-owned data and queued jobs.
- Payment/financial records follow legal retention rules before purge.

## 18. Privacy and security

- Private by default.
- Client links scoped, revocable, expiring.
- Server-side authorization on every resource.
- Tenant and role checks.
- No payment credentials stored.
- No WhatsApp content without opt-in.
- Logs exclude document bodies, invoice details, contact data, tokens, and payment references beyond provider IDs.
- GDPR/DPDP-ready deletion/export foundations.
- Encrypt network traffic and provider credentials.

## 19. Onboarding

1. Create account.
2. Create business: name, GSTIN optional at start, address/state.
3. Choose starter services.
4. Connect calendar optional.
5. Create first client.
6. Create first proposal.
7. Send first client pack.

Goal: first proposal under 30 minutes.

## 20. Release sequencing

1. Foundation pivot, business/contact/job/service model.
2. Proposal and client pack.
3. GST invoice and PDF.
4. Manual UPI request and reconciliation.
5. Razorpay live integration.
6. WhatsApp and email reminders.
7. Fixed automations.
8. Reports and dashboard.
9. Scheduling and integrations.
10. Security, legal, accessibility, release.

## 21. Success measures

- Time to first proposal sent.
- Proposal view-to-acceptance rate.
- Invoice issue-to-payment time.
- Overdue days reduced.
- Percentage invoices paid through Ritten link.
- WhatsApp/email opt-out and block rate.
- 4-week and 8-week paid retention.
- Support time per paid account.
- Paid conversion after first invoice/payment cycle.

## 22. Open product questions

- Exact first vertical sub-niche: management consulting, marketing agencies, or design studios.
- Contract/proposal template ownership and legal review process.
- Standalone payment request versus invoice-only MVP.
- Whether client messaging starts with email-only or WhatsApp-required.
- e-invoice timing relative to first ₹5 crore customer.
- Team pricing and limits.
- Branding/wordmark/colors.
