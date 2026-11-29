# 07 — Transaction Approval / Pending Review

**Reference position:** Row 2, column 2.  
**Route contract:** `/home/review/:candidateId` (or the review queue parent).  
**Purpose:** Let the user decide whether a detected candidate should become a confirmed transaction.

## Visual composition

- Black canvas, native Android status bar.
- Back chevron upper-left.
- Centered heading: `Transaction pending`.
- One large centered charcoal rounded card with source/merchant icon tile, merchant name, prominent amount, and muted date/time.
- Centered question below: `Do you want to add this expense?`
- Large white `Approve` button.
- Full-width dark outlined `Ignore` button.
- Quiet `Report` action below.
- No bottom navigation. This is a focused decision screen, not a tab.

Reference fixture: Amazon India, ₹1,499, Today · 4:32 PM. This is synthetic illustration data only.

## Controls and behavior

| Element | Interaction | Required result |
|---|---|---|
| Back chevron/system back | Tap/back | Return to queue or Home without changing candidate status. |
| Transaction card | Tap | Open a detail/edit-before-confirm view or sheet. Preserve the simple reference composition; do not add a permanently visible fourth primary button. |
| Approve | Tap | Confirm this candidate exactly once after ownership/status revalidation. Disable during mutation; update local SQLite transactionally; refresh aggregates after persistence succeeds. |
| Ignore | Tap | Move candidate to ignored/recoverable state. It must remain recoverable and must not affect confirmed totals. |
| Report | Tap | Open a real issue/correction flow with candidate context. If reporting backend is unavailable, show a truthful unavailable state rather than a fake sent result. |
| Queue next item | After successful decision | Move to next pending candidate or show the caught-up state. Never skip a candidate silently. |

## Financial correctness and idempotency

- Only a detected candidate in pending state can be approved.
- Re-check candidate owner and current status at mutation time.
- Duplicate taps, retries, app resume, and repeated provider events must not create duplicate confirmed transactions.
- If already confirmed/ignored, do not apply a second transition; refresh and explain current status.
- Approval copies only the necessary normalized transaction fields into the confirmed ledger. Raw source message/notification text must never be uploaded or exposed in this screen.
- Pending and ignored records do not affect confirmed balance, budgets, spending chart, or social feed.
- Ignore is not permanent deletion. Provide a future recover/ignored-items path as defined in the route inventory.
- Edit-before-confirm must validate amount, currency, date, category and account; save and confirm as one explicit user decision or a two-step flow that clearly communicates the result.
- Report is separate from Ignore and Approve.
- Dismissing/backing out never approves or ignores.

## States

- Loading candidate.
- Candidate pending and actionable.
- Candidate already resolved (refresh state; do not repeat action).
- Candidate missing/removed.
- Candidate duplicate warning.
- Approving.
- Ignoring.
- Report flow unavailable/error/success (only real success).
- No more pending candidates: show `You're all caught up` and a route back.
- Offline: local decisions may persist if local-first mutation is supported; sync later. Never claim remote sync completed while offline.
- Persistence error: keep candidate pending and show retry.

## Navigation

- Home pending card opens queue.
- Queue opens one candidate at a time.
- Back returns to previous queue position.
- After decision, next candidate is deterministic (e.g. oldest first) and must not re-present a resolved record.
- Completion returns to Home/Activity without changing financial data beyond the confirmed decision.

## Accessibility

- Merchant, amount, date/time and pending status are read as one coherent summary.
- Approve and Ignore have explicit labels and confirmation feedback.
- Report is distinguishable from primary actions.
- Do not use green/red alone to communicate decision state.
- Disable actions and announce progress while saving.

## Acceptance checklist

- [ ] Card hierarchy and three visible actions match reference.
- [ ] Approve and Ignore mutate only pending owned candidates.
- [ ] Idempotency and duplicate handling are tested.
- [ ] Edit-before-confirm path exists without visual clutter.
- [ ] Back/dismiss never changes status.
- [ ] Pending/ignored exclusion from all confirmed aggregates is tested.
- [ ] No SMS/notification permission or raw-message upload is introduced.
