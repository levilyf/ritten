# Ritten coding-agent instructions

## Mandatory startup reading

Every session, read in order:

1. `docs/MASTER_PLAN.md`
2. `docs/DECISIONS.md`
3. `docs/EXECUTION_BACKLOG.md`
4. `docs/PROGRESS.md`
5. `docs/AGENT_WORKFLOW.md`
6. `README.md`
7. Relevant detailed specs before changing that area.

Do not ask owner what to do next when backlog contains unblocked task.

## Project rules

- Ritten is clean-room, India-first client operations platform for independent consultants and service studios.
- Initial vertical slice: lead → proposal → GST invoice → UPI request → follow-up.
- Never copy HoneyBook source code, trademarks, protected assets, copy, or visual trade dress.
- Android-first. Expo / React Native / TypeScript.
- Mandatory authentication. No guest mode for internal data.
- Supabase Auth identity only. Business data hosted under approved Cloudflare architecture.
- Exact hosted-data split remains owner-gated.
- Cloudflare is backend ecosystem.
- Integer minor units for money; INR uses paise. Never floating-point money arithmetic.
- GST-native invoices: GSTIN, HSN/SAC, taxable value, CGST/SGST/IGST, place of supply, sequential invoice series.
- UPI-first payments. No pooled funds/custody initially.
- WhatsApp consent required and auditable. Utility category default.
- Five fixed automation recipes before visual workflow builder.
- No full accounting/payroll/lending/marketplace scope in first release.
- Client links scoped, expiring, revocable, audited.
- Server authorization required. Route guards are UX, not security.
- Use synthetic fixtures only. Never commit real client/payment/WhatsApp data.
- Strict TypeScript. Tests for business rules, money, GST, state transitions, security boundaries.

## Autonomy

Choose next unblocked backlog task. Make routine reversible decisions independently and record meaningful choices. Keep changes small and buildable.

Ask owner only for decisions in `docs/DECISIONS.md` or new material decision affecting privacy, security, architecture, recurring cost, product scope, legal exposure, or destructive operations. When blocked, record decision and continue independent work.

## Architecture guardrails

- Do not add backend ecosystem outside Cloudflare.
- Do not build custom auth/password storage.
- Do not decide hosted-data split without owner approval.
- Do not activate live payment/WhatsApp/e-invoice providers without owner approval.
- Keep provider-specific code behind adapters.
- Keep domain logic independent from React Native/vendor SDKs.
- No production auth may be faked with mock implementation.
- Server authorization on every protected resource.
- No destructive migration/irreversible deletion without explicit approval.
- Do not issue legal e-invoice IRN without certified path.
- Do not make legal e-signature claims without reviewed provider/templates.

## UI guardrails

- Read `docs/UI_REFERENCE_SPEC.md` and `docs/DESIGN_SYSTEM.md` before UI work.
- If Ritten-specific reference does not yet exist, follow written screen contracts and temporary Ritten design tokens; never reuse HoneyBook visual treatment.
- Implement real accessible components. Never use screenshots as app UI.
- Every visible control has real behavior or explicit unavailable/development state.
- Responsive down to mobile; visible keyboard focus; reduced motion respected.
- Capture screenshots and compare when reference exists. Never claim pixel-perfect without actual comparison.

## Verification and reporting

Every task:

1. Inspect existing code/tests.
2. Implement smallest coherent change.
3. Add/update tests.
4. Run relevant checks.
5. Update backlog and progress.
6. Commit focused changes.
7. Report files, commands, exact results, remaining issues.

Never claim tests/builds/security/visual comparison passed unless actually performed.

## Stop conditions

Stop only affected task and record owner decision when:

- Hosted database/Cloudflare split or production release proposed.
- Live Razorpay/WhatsApp/GSP integration involved.
- Production OAuth/email config required.
- Legal templates, tax claims, age/jurisdiction decisions needed.
- Destructive migration/data deletion/retention policy proposed.
- New recurring vendor/cost introduced.

Continue unrelated unblocked tasks.
