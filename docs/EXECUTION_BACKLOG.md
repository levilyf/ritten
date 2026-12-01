# Scout Execution Backlog

**Purpose:** Persistent ordered queue for an AI coding agent. Pick the first unblocked task. Do not ask the owner what to do next.

## Status key
- [ ] Not started
- [~] In progress
- [x] Completed and verified
- [!] Blocked by an owner decision or external dependency

Update this file after every task. Include commit/PR reference and actual test results in the task notes or progress log.

## Phase 0 — Audit and planning

- [x] **P0-01 Repository audit:** inspected all files, dependencies, workflows, build scripts, Expo compatibility, and current CI. Repository contains documentation only; app scaffold, package manifests, lockfile, tests, workflows, and build scripts are absent. Baseline checks unavailable. Verified 2026-11-27; commit `8a7764e`.
- [x] **P0-02 Documentation consistency:** aligned implementation-status claims across README, PRODUCT_SPEC, DECISIONS, backlog, and PROGRESS with ARCHITECTURE. Verified 2026-11-27; no product decisions changed. Commit `a3ed748`.
- [x] **P0-03 Route inventory:** produced `docs/ROUTE_INVENTORY.md` covering PRODUCT_SPEC routes, auth, parent navigation, state requirements, access rules, and release phase. Verified 2026-11-27; commit `4425f18`.
- [x] **P0-04 Product scope map:** produced `docs/SCOPE_MAP.md` marking MVP, later, proposed/validation-dependent, decision-gated, and prohibited scope. Verified 2026-11-27; commit `c8c0e5b`.
- [x] **P0-05 Baseline CI:** attempted install, typecheck, lint, tests, format check, Expo doctor, and Android checks. All project checks unavailable or failed because no `package.json`, lockfile, source tree, CI, or Android project exists. Verified 2026-11-27; commit `84154dc`.

## Phase 1 — Technical and UI foundation

- [x] **P1-01 Expo/React Native compatibility:** recorded environment and registry baseline in `docs/COMPATIBILITY.md`; scaffold/package alignment and Android/CI validation remain pending scaffold creation. Verified 2026-11-27; commit `439eb06`.
- [x] **P1-02 Workspace health:** recorded missing manifests, workspace, lockfile, scripts, strict TS, lint, format, and CI in `docs/WORKSPACE_HEALTH.md`; recreated minimal Expo workspace and committed lockfile. Verified 2026-11-27; commit `d90f14d`.
- [x] **P1-03 Design tokens:** centralized Scout colors, spacing, radii, typography, elevation, icon sizes, and motion values in `src/design/tokens.ts`. Values follow DESIGN_SYSTEM/UI_REFERENCE_SPEC baseline; final measured tuning remains open. Verified 2026-11-27; commit `ce95610`.
- [x] **P1-04 Typography and icons:** inspected installed dependencies/assets; recorded system sans-serif baseline and deferred single outline icon-family selection in `docs/TYPOGRAPHY_ICONS.md`. Verified 2026-11-27; commit `da107a1`.
- [x] **P1-05 Shared UI primitives:** added typed React Native primitives in `src/ui/primitives.tsx` for screen shell, labels, buttons, fields, cards, dividers, icon buttons, and centered loading/empty/error states. Verified 2026-11-27; commit `396ad83`.
- [x] **P1-06 Navigation shell:** added typed root/tab routes and five-tab Home, Activity, Social, Budgets, Profile shell in `src/navigation/`. Profile remains configurable at route level; final Profile/More decision remains open. Verified 2026-11-27; commit `e971122`.
- [x] **P1-07 Local SQLite foundation:** selected SDK-compatible Expo SQLite `58.0.18`; added versioned migration/client in `src/database/` with account-scoped owner IDs and transaction constraints. Repository and migration runtime tests remain pending test foundation.
- [x] **P1-08 Domain package:** added typed currency/money, entity IDs, transaction/account types, integer minor-unit validation, currency guards, and formatting in `src/domain/`. Pure tests remain pending P1-09. Verified 2026-11-27; commit `1216834`.
- [x] **P1-09 Test foundation:** added Vitest, domain test conventions, `docs/TESTING.md`, and initial money/ID tests. Repository, component, navigation, and Android smoke tests remain pending their runtime environments. Verified 2026-11-27; commit `1b3f28d`.

- [~] **P1-10 Loading and motion primitives:** added reusable animated shimmer skeletons for Home, Activity, and Budgets; a rotating loading indicator; and a branded launch state during session hydration. Android runtime, accessibility reduced-motion behavior, and CI verification pending. Started 2026-12-01; commits `42db130`, `4c4c3c0`, `0c1ead7`, `070aadbd`, `c8f45c1`, `9edca92`, `1adb083`.

## Phase 2 — Authentication and onboarding

- [~] **P2-01 Auth provider decision pack:** Supabase Auth Free selected and project verified at `$0/month`; provider adapter integration started. Remaining: dashboard Auth provider configuration, Google OAuth redirect, Cloudflare JWT verification, export/deletion, and free-limit confirmation.
- [x] **P2-02 Auth adapter contract:** added provider-independent auth/session types and sign-in, sign-up, Google, verification, recovery, refresh, sign-out, and deletion interfaces in `src/auth/contracts.ts`; added boundary validation tests. No provider SDK or production implementation. Verified 2026-11-27; commit `f35c36c`.
- [~] **P2-03 Login and sign-up UI:** test-adapter login/sign-up screen includes Google action, validation, loading/error states, login/signup switching, recovery navigation, and protected transition. Still incomplete: production adapter integration.
- [~] **P2-04 Recovery and verification UI:** recovery/verification screens now include reset cooldown, open-email action, reset-completion screen, validation, loading/error states, and non-enumerating response. Still incomplete: production provider flow.
- [x] **P2-05 Protected route guard:** added provider-neutral route state guard with loading, signed-out, expiry-boundary, and protected states plus guard tests in `src/auth/routeGuard.ts`. UI/session persistence integration remains pending. Verified 2026-11-27; commit `515ab1e`.
- [~] **P2-06 Secure session storage:** Expo SecureStore, session manager, Supabase auth events, expiry handling, account isolation tests, and native Google OAuth callback flow added. Remaining: dashboard/Google configuration and device/runtime tests; Android run blocked by no device/emulator.
- [~] **P2-07 Onboarding:** profile, local normalized username availability, currency, privacy, optional account step, completion UI, SQLite persistence, hydration, and authenticated routing exist. Still incomplete: production username uniqueness enforcement and Android validation.
- [!] **P2-08 Auth security tests:** route/session/account identity, owner-filter, account-linking, error-redaction, token-safety, and authorization contract coverage exists. Real SQLite/provider/device tests blocked: no Android device/emulator and no SQLite CLI/native runtime available. Do not replace with fake SQLite test.

## Phase 3 — Private finance core

- [x] **P3-01 Data model review:** documented account, category, transaction, transfer, budget, ownership, money, aggregate, deletion, and migration invariants in `docs/DATA_MODEL.md`. No destructive schema change made. Verified 2026-11-27; commit `0660b14`.
- [x] **P3-02 Account management:** added owner-scoped account creation/list repository and migration v2 opening-balance/archive columns in `src/database/accounts.ts` and `src/database/migrations.ts`. Edit/archive UI and balance history remain pending. Verified 2026-11-27; commit `f544060`.
- [x] **P3-03 Categories:** added owner/system category schema migration v3 and owner-scoped create/list repository with expense/income kind validation in `src/database/categories.ts`. Category edit/archive and transaction assignment remain pending. Verified 2026-11-27; commit `ac975e1`.
- [x] **P3-04 Money utilities:** added integer minor-unit parsing, formatting, add/subtract/sum aggregation, safe-integer validation, and currency mismatch guards with tests in `src/domain/money.ts`. Verified 2026-11-28; commit `4e36fa6`.
- [~] **P3-05 Transaction domain:** added validation, idempotency, confirmed-state, transfer-pair, edit/delete rules, owner-scoped SQLite CRUD, and atomic transfer-pair repository in `src/domain/` and `src/database/`. Runtime persistence tests remain.
- [~] **P3-06 Manual transaction forms:** shared form follows UI/product contract with INR display input, exact paise conversion, validation, Home wiring, and transaction detail baseline. Edit persistence and Android screenshot QA remain.
- [~] **P3-07 Activity:** grouped list, type filters, sorting, and detail navigation implemented. Category detail now opens from Activity and shows confirmed newest-first transactions, current-month and all-time totals per currency/kind, plus loading, empty, error, and back states. Search still lacks merchant/description because those fields are not persisted; add them with a non-destructive migration before claiming completion. Verified 2026-12-01; commit `a40c20d`; CI run `46593562403` and Android APK run `46593562197` passed.
- [~] **P3-08 Home dashboard:** confirmed balance, recent activity, and quick actions implemented in `src/finance/HomeScreen.tsx`; trend/time filters and full widget set remain.
- [~] **P3-09 Budgets:** local create/list/progress/edit/delete baseline implemented. Added calendar-based weekly/monthly confirmed-expense calculation and per-budget independent progress rendering in `src/domain/budgetProgress.ts` and `src/finance/BudgetsScreen.tsx`; pure tests added, awaiting GitHub Actions verification. Category/date scope remains outside the current budget model.
- [~] **P3-10 Export:** tested CSV serialization, device file creation/share, and confirmation UI implemented; Android share-sheet validation remains.
- [~] **P3-11 Finance test suite:** pure aggregate and transaction-domain tests cover pending/ignored exclusion, transfer exclusion, and transaction search. Added weekly/monthly budget-period tests. Runtime repository/opening-balance/edit/delete/transfer tests remain blocked by native SQLite runtime.

## Phase 4 — Sync and backend foundation (decision-gated)

- [ ] **P4-01 Cloudflare architecture decision:** evaluate Workers/API, D1 or other approved persistence, R2/media, Durable Objects if needed, security boundaries, cost, limits, and operational complexity. No service is assumed approved.
- [ ] **P4-02 Sync protocol decision:** define outbox, idempotency, versioning, conflict rules, tombstones, retry, account switching, and deletion propagation.
- [ ] **P4-03 API contracts:** typed request/response schemas and authorization requirements.
- [ ] **P4-04 Cloudflare implementation:** only after P4-01 approval; implement minimal required services, environment separation, secrets, migrations, and tests.
- [ ] **P4-05 Sync implementation:** local-first outbox, retry, conflict handling, offline indicators, per-account isolation.
- [ ] **P4-06 Security tests:** authorization, cross-user isolation, replay, idempotency, revocation, deletion.

## Phase 5 — Transaction review (source approval required)

- [ ] **P5-01 Source decision:** compare manual CSV import, notification access, SMS access, or other viable sources for reliability, Android restrictions, privacy, and policy. Recommend one first source.
- [ ] **P5-02 On-device privacy design:** if any message/notification source is approved, raw content remains on device and is minimized; no raw content upload or logging.
- [ ] **P5-03 Detection adapter and candidate model:** synthetic fixtures first; pending/confirmed/ignored lifecycle.
- [ ] **P5-04 Review queue UI:** approve/count, edit, ignore, restore, report, duplicate handling.
- [ ] **P5-05 Review correctness tests:** no double count, no silent approval, no pending/ignored aggregation, no automatic social sharing.
- [ ] **P5-06 Permission education and Android integration:** only after explicit owner approval and policy/security review.

## Phase 6 — Social foundation and sharing

- [x] **P6-01 Relationship model decision:** owner selected mutual friendships only; both users must accept. No follower/following model in the initial release. Recorded as D-017. Feed direction is purchase-first, recorded as D-018.
- [ ] **P6-02 Profile and username search:** unique username, rate limiting, privacy-aware discovery.
- [ ] **P6-03 Friend requests:** send, accept, reject, cancel, remove, block, unblock.
- [ ] **P6-04 Reports and moderation:** user/content reports, rate limits, content removal, operational process.
- [~] **P6-05 Sharing model:** purchase-first posts; per-post audience and field selection, exact preview, revocation, and audit required. Friendship does not automatically grant post visibility. Ongoing financial sharing remains out of scope.
- [ ] **P6-06 Purchase post composer:** caption and optional image; category and amount individually opt-in; explicit audience and preview required.
- [ ] **P6-07 Purchase feed and post detail:** server-authorized purchase-post projection; never fetch private transaction records for display.
- [ ] **P6-08 Reactions/comments:** only after abuse prevention, blocking, reporting, and moderation controls.
- [ ] **P6-09 Social privacy tests:** unauthorized access, revocation, friend removal, block, audience leakage, deleted content.

## Phase 7 — Additional modules

- [ ] **P7-01 Savings goals and contributions.**
- [ ] **P7-02 Recurring schedules and reminders; predictions never auto-confirm transactions.**
- [ ] **P7-03 Notifications inbox and safe preview settings.**
- [ ] **P7-04 Settings, appearance, currency, privacy, sessions, blocked users.**
- [ ] **P7-05 Support, feedback, legal pages, licenses.**
- [ ] **P7-06 Complete account export, deletion, retention, and backup lifecycle.**

## Phase 8 — Release readiness

- [ ] **P8-01 Visual QA:** screenshot all reference screens at matching Android viewports and compare geometry, typography, spacing, colors, and states.
- [ ] **P8-02 Accessibility:** screen reader, font scaling, contrast, touch targets, keyboard/focus.
- [ ] **P8-03 Performance:** startup, lists, database, image loading, memory, offline behavior.
- [ ] **P8-04 Security review:** auth, local storage, sync, API authorization, privacy, logging, secrets.
- [ ] **P8-05 Legal/privacy readiness:** jurisdiction and age policy, privacy disclosures, permission rationale, retention/deletion.
- [ ] **P8-06 Release pipeline:** signed Android build, versioning, release notes, rollback and crash monitoring.
- [ ] **P8-07 Final acceptance:** run complete CI and critical end-to-end journeys; publish known limitations.

## Current next task

Continue **P3-07 Activity**: add non-destructive transaction merchant/description persistence, wire manual entry, edit, detail, search, and Activity labels, then rerun CI and Android validation. The repository PNG is 1212 × 1298 rather than the canonical 1434 × 1536 source, and no Android device/emulator is available; visual sign-off remains blocked.
