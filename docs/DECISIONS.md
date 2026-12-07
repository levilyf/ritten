# Ritten Decision Register

Canonical record of owner decisions. Update this file whenever decision made. Never silently convert proposal into accepted decision.

## Status meanings

- **Accepted:** owner-approved; implement within stated boundaries.
- **Proposed:** recommended, not yet approved.
- **Open:** requires decision before dependent work.
- **Rejected:** do not implement unless reconsidered.

## Accepted decisions

| ID | Decision | Constraints / notes |
|---|---|---|
| D-001 | Product working name is Ritten | India-first client operations platform; clean-room HoneyBook equivalent. |
| D-002 | Initial segment is independent B2B consultants and 1–5 person service studios | 5–30 active clients/month; ₹25k–₹2L engagement range; owner-led sales/delivery/collections. |
| D-003 | First vertical slice is lead → proposal → GST invoice → UPI request → follow-up | One job record across full flow. |
| D-004 | Clean-room implementation | No HoneyBook source, trademarks, protected assets, copy, or visual trade dress. Equivalent user outcomes through original implementation. |
| D-005 | Mobile-first Android app | Expo / React Native / TypeScript inherited from Scout foundation. |
| D-006 | Mandatory authentication | No guest mode; email/password and Google sign-in. |
| D-007 | Supabase Auth selected for identity | Supabase project `xdjpzmbkllhpnzjkmsjh` in Scout org. Verify production config and limits before launch. |
| D-008 | Cloudflare is backend ecosystem | Workers, D1, KV, R2, Queues available in account `1ea24af328288a417cd138c016925f49`; exact service split remains open. |
| D-009 | Local-first inherited foundation | SQLite device cache and outbox; hosted database becomes remote source of truth for shared client data. |
| D-010 | Integer minor units for money | INR uses paise; never floating-point arithmetic. |
| D-011 | GST-native invoicing | GSTIN, HSN/SAC, taxable value, CGST/SGST/IGST, place of supply, sequential invoice series. |
| D-012 | UPI-first payments | Razorpay Payment Link/Checkout or customer-hosted QR. Pass through gateway fee; no pooled funds initially. |
| D-013 | Consent-aware WhatsApp | Opt-in ledger, approved templates, utility category default, STOP, delivery audit. |
| D-014 | Five fixed automation recipes before visual builder | Proposal sent, invoice sent, invoice overdue, payment received, session reminder. |
| D-015 | No full accounting rebuild | Integrate or export to Zoho Books/Tally; build collections and tax views only. |
| D-016 | Proposal acceptance is not legal e-signature initially | Typed acceptance plus reviewed template disclosure; certified e-sign later if demand warrants. |
| D-017 | Customer-hosted payment collection | No marketplace/custody model until licensed flow and unit economics proven. |
| D-018 | Ritten shares Scout technical foundation | Reuse auth/session, SQLite migration pattern, money utilities, CI, APK workflow, design primitives; remove personal-finance UI/domain that does not fit. |
| D-019 | Cloudflare Workers + D1 is hosted business data plane | Accepted in ADR 0001. Supabase Auth remains identity only; mobile SQLite is cache/outbox; KV non-authoritative; Queues/DO deferred; R2 requires owner activation. |

## Open decisions

| ID | Decision needed | Why it matters | Safe work that can continue |
|---|---|---|---|
| O-001 | Exact Cloudflare hosted-data split | **Resolved by D-019:** Workers API + D1 source of truth; Supabase Auth identity only. | Domain model, API contracts, adapter interfaces, threat model |
| O-002 | Local-first vs hosted-first for shared client data | **Partially resolved by D-019:** hosted D1 is source of truth for shared records; mobile SQLite is cache/outbox and offline drafts only. Detailed conflict policy remains open. | Offline draft behavior, API contracts, outbox interface |
| O-003 | Razorpay account and live payment activation | Payment collection requires account/config | Manual UPI request, reconciliation, provider-neutral payment interface |
| O-004 | WhatsApp Business account, BSP, templates, spend | Meta approval and per-message cost | Consent model, template catalog, provider adapter, email fallback |
| O-005 | Certified GSP/e-invoice provider | IRN/QR integration and compliance | GST invoice rules, PDF, offline/email delivery, tax summary |
| O-006 | Legal contract/proposal templates | Legal exposure | Placeholder/template schema, disclosure copy, acceptance mechanics |
| O-007 | Production domain | Brand and deployment | Local and staging deployment |
| O-008 | Retention/deletion policy and privacy notices | DPDP/legal exposure | Data inventory, export/delete workflows, consent logs |
| O-009 | Paid pricing and refund policy | Revenue/commercial risk | Free MVP, usage counters, feature entitlements |
| O-010 | Email/SMS/error-reporting vendors | Operational costs and reliability | Provider interfaces, outbox, local activity log |
| O-011 | Brand identity: wordmark, color, logo, domain | Product recognition and marketing | Temporary typography/color tokens and plain wordmark |
| O-012 | Exact Ritten screen reference | Pixel-level implementation | Written product/IA contract and reusable UI primitives |

## Rejected / prohibited until reconsidered

- Copying HoneyBook source, trademarks, protected assets, or visual trade dress.
- Full accounting/payroll/lending/marketplace scope in first release.
- Pooling/custody of customer funds.
- WhatsApp marketing by default.
- E-invoice IRN generation without certified path.
- Legal e-signature claims without reviewed provider/templates.
- Public API before core flow retention.
- Floating-point money.
- Synthetic/demo data presented as live.
- Production customer data during development.
- Claiming legal, tax, security, production, or pixel-perfect status without evidence.

## Decision procedure

1. Agent identifies exact decision and dependent work.
2. Agent records options, trade-offs, recommendation, reversibility, privacy/security impact, and cost.
3. Agent asks owner one focused question only when decision blocks safe progress.
4. After approval, update this register and affected specifications.
5. Resume backlog without asking owner to repeat decision.

Routine reversible choices recorded as implementation notes, not escalated.
