# Ritten Privacy and Permissions Model

**Status:** Product baseline. Mandatory authentication accepted.

## 1. Default stance

Ritten stores business/client financial and communication data. Private is default. Client access is explicit, scoped, revocable, and limited to selected content.

- Signed-out users may access welcome, auth, recovery, terms, privacy, and public lead/booking pages only.
- All business, client, job, invoice, payment, document, and messaging data requires authenticated session and server-side authorization.
- Authentication proves account access; it does not grant client access, sharing consent, messaging consent, or payment authority.
- Friend/team relationships never grant blanket access to all business records.
- Public client links use scoped random tokens, can expire, and are revocable.

## 2. Authentication boundaries

- Mandatory sign-up/login; no guest mode for internal data.
- Email/password and Google sign-in via Supabase Auth.
- No custom password storage.
- Session tokens stored in platform secure storage.
- Google account linking requires verified identity and explicit user-controlled flow.
- Route guards are UX, not security.
- Sign-out clears protected in-memory state and stops pending client-link mutations.
- Account deletion includes identity, business data, client data, documents, invoices, payments, consents, queued work, and retention handling.

## 3. Data classes

| Data | Default |
|---|---|
| Business profile and brand | Workspace members only |
| Client contact details | Workspace members; never public by default |
| Client inquiry notes | Workspace members |
| Proposal and contract | Workspace members; client only through explicit link/block |
| Issued invoice and payment records | Workspace members; client only through explicit link/block |
| Internal notes, margin, pipeline, task assignment | Workspace members; never client-visible |
| Client portal access token | Client only; revocable; scoped |
| WhatsApp/email consent | Workspace members; audit only |
| Payment gateway credentials | Workspace owner/admin; never client-visible |
| Bookkeeper access | Financial read/export scope only |
| Activity/audit log | Workspace scoped; immutable for sensitive events |

## 4. Client link permissions

Every client-facing link has:

- Resource scope: specific proposal, contract, invoice, payment request, booking, file set, or combined pack.
- Expiry.
- Revocation.
- Optional client identity check.
- Optional read-only vs action scope.
- Access audit.

Default excludes internal notes, pipeline, margin, automation, team, billing, and integration data.

## 5. Sharing and visibility

- Visibility set per block/item, not globally.
- Preview exact client-visible content before sending.
- Revoke access to future reads.
- Revocation cannot erase material already downloaded/viewed; state honestly.
- Never expose another client's data by guessed ID or relation.
- File downloads use short-lived signed URLs.
- Client upload files scanned and scoped before availability.

## 6. Messaging privacy

- WhatsApp contact requires recorded opt-in before subsequent business messages.
- Store source, timestamp, category, template version, and revocation.
- Utility templates for transactional messages.
- Marketing messages excluded initially.
- STOP suppression is immediate and auditable.
- Message body avoids unnecessary sensitive details; use deep link.
- Email unsubscribe applies to non-transactional messages only.
- Provider delivery receipts stored without message body in logs.

## 7. Payment and invoice privacy

- Ritten does not store card/UPI credentials.
- Gateway references are opaque and scoped.
- Payment requests, invoices, receipts, and refund records are business-authorized.
- Client can access only explicitly shared invoice/payment request.
- Bookkeeper can read financial data without editing client communication.
- Payment writes, reconciliation, refund, and status overrides are audited.

## 8. GST and invoice privacy

- GSTIN, legal address, tax registrations, and financial reports are workspace-scoped.
- Client-visible invoice may expose required invoice details only.
- Internal margin, cost, and payment fee reports remain internal.
- E-invoice payload/IRN handling follows certified provider policy and access control.
- Invoice export/retention follows applicable law.

## 9. Tenant and role boundaries

- Every query scoped by business/workspace and role.
- Server verifies ownership on all reads/writes.
- Collaborator access limited to assigned jobs plus needed client records.
- Bookkeeper read/export scope separated from marketing/content permissions.
- Owner-only actions: membership, destructive business actions, ownership transfer, integration credentials.
- Cross-workspace ID access returns not found, not disclosure of another tenant’s record.
- Tests cover cross-tenant and role-boundary failures.

## 10. Security requirements

- Encrypt network traffic and provider credentials.
- Least-privilege service credentials.
- Validate ownership, role, state transition, and input at server boundary.
- Idempotency on all money and external side-effect writes.
- Signed/verified provider webhooks with replay window and deduplication.
- Rate limits on auth, public links, uploads, forms, and provider calls.
- Logs exclude document bodies, invoice details, contact data, tokens, and sensitive provider payloads.
- Synthetic fixtures only in development and tests.
- Backup, restore, deletion, retention, and incident response defined before production.
- Secrets only in approved environment/secret stores; never repository or client bundle.

## 11. DPDP and retention

- Notice at sign-up and business creation.
- Consent ledger for optional marketing/WhatsApp categories.
- Data inventory and purpose mapping.
- Access, correction, erasure, and grievance flows.
- Processor contracts with email, WhatsApp, cloud, payment, and e-invoice providers.
- Retention periods per data class; financial records follow law.
- Account export before deletion where technically feasible.
- Production legal texts require qualified review; agent draft is not legal advice.

## 12. Architecture/decision boundaries

- Supabase Auth identity only; business data hosted under approved Cloudflare architecture.
- Exact hosted-data split remains open until O-001.
- Local cache stores only data for authenticated user/workspace and clears on sign-out/deletion.
- Shared client data never trusts local cache as authoritative after sync conflict.
- Razorpay/WhatsApp/GSP providers remain behind adapters.
- No real client/payment data during development.
