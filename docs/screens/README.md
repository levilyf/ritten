# Scout screen-by-screen implementation specifications

**Purpose:** This folder is the detailed, screen-level implementation contract for the 15 phones in the owner's canonical Scout reference board (1434 × 1536 PNG, five columns by three rows).

**Start here:** Read this file, then read the individual screen file before touching that screen. These files expand, not replace, `docs/UI_REFERENCE_SPEC.md`, `docs/DESIGN_SYSTEM.md`, `docs/PRODUCT_SPEC.md`, `docs/PRIVACY_MODEL.md`, `docs/ROUTE_INVENTORY.md`, and `docs/DECISIONS.md`.

## Screen files

| # | File | Reference label | Area |
|---|---|---|---|
| 01 | [01-login.md](./01-login.md) | Welcome / Login | Authentication |
| 02 | [02-sign-up.md](./02-sign-up.md) | Sign Up | Authentication |
| 03 | [03-email-verification.md](./03-email-verification.md) | Verification | Authentication |
| 04 | [04-profile-onboarding.md](./04-profile-onboarding.md) | Onboarding | Onboarding |
| 05 | [05-password-recovery.md](./05-password-recovery.md) | Recovery | Authentication |
| 06 | [06-home-dashboard.md](./06-home-dashboard.md) | Home / Dashboard | Finance |
| 07 | [07-transaction-approval.md](./07-transaction-approval.md) | Transaction Approval | Finance |
| 08 | [08-activity.md](./08-activity.md) | Activity / Transactions | Finance |
| 09 | [09-budgets.md](./09-budgets.md) | Budgets | Finance |
| 10 | [10-savings-goals.md](./10-savings-goals.md) | Savings / Goals | Finance |
| 11 | [11-social-feed.md](./11-social-feed.md) | Social Feed | Social |
| 12 | [12-friend-profile.md](./12-friend-profile.md) | Profile (Friend) | Social |
| 13 | [13-settings.md](./13-settings.md) | Settings | Account |
| 14 | [14-support-help.md](./14-support-help.md) | Support / Help | Account |
| 15 | [15-account-management.md](./15-account-management.md) | Account | Account |

## Mandatory rules for every implementation

1. Treat the image as the visual source of truth. Match the visible composition, order, copy, alignment, spacing, dimensions, borders, radii, icon scale, typography hierarchy, and density. Do not redesign it.
2. Build actual accessible React Native controls and data-driven views. Never use the reference image as a screen background or substitute screenshot.
3. The reference contains mock financial identities and values. They are fixtures only, never production defaults or real user data.
4. Preserve product invariants: mandatory auth/no guest mode; SQLite is the local source of truth; money is integer minor units (INR paise); detected transactions stay pending until user review; pending/ignored items never enter confirmed totals; transfers are neither income nor expenses; financial sharing is explicit and separate from transaction confirmation.
5. Private by default. Friendship does not expose balances, transaction histories, spending totals, savings totals, or account identifiers. Social data appears only under explicit owner-controlled sharing scopes.
6. Every visible control must work. If its backend/decision is not ready, show a truthful disabled/unavailable state or keep it out of the enabled production path. Never fake success.
7. Every screen must define loading, empty, error, offline, disabled, and success behavior as relevant. Preserve form input after recoverable errors.
8. Android-first: use real Android system bars, safe areas, keyboard insets, back behavior, and native share/photo pickers. Do not draw fake iOS status chrome from the mockup.
9. Use shared components and tokens. Do not add one-off styling values just to patch a single screen without measuring and recording the reason.
10. Test the complete interaction path, not only the static screenshot. Record actual test/build/screenshot evidence.

## Per-screen specification standard

Each screen document must be kept current with:
- purpose and entry conditions;
- exact visible hierarchy and layout order;
- every control, tap target, gesture and result;
- data source, formatting and calculation rules;
- validation, confirmation and idempotency rules;
- loading, empty, error, offline and permission states;
- navigation and back behavior;
- accessibility and keyboard behavior;
- acceptance criteria and visual QA checklist;
- implementation status and known blockers.

## Shared navigation contract

The five tabs shown in the reference are **Home, Activity, Social, Budgets, Profile**. Tab order and labels must match. Profile is the fifth tab; Settings, Support and Account are destinations reached from Profile/Settings, not extra tabs. Screens without a tab bar in the reference must not gain one merely for consistency.

The app must never show protected finance/social content to signed-out users. On sign-out or session expiry, clear protected in-memory state and route to authentication.

## Ambiguities and approval gates

- The screenshot is a visual specification, not authority to expose another person's private financial data. Friend metrics are only renderable when the owner explicitly shared the exact metric and audience.
- Friend relationship semantics remain open in `docs/DECISIONS.md`; do not silently implement follower-only behavior if the approved model is mutual friendship.
- The production transaction-detection source remains unapproved. The approval screen may be tested with synthetic pending candidates, but do not request SMS/notification permissions or invent a production detection pipeline.
- Cloudflare services, sync protocol, social backend, moderation operations, and some support destinations remain incomplete/open. Do not simulate server success.
- Values, names, merchants, and posts visible in the reference are examples. Use clearly labeled development fixtures only.

## Definition of done for one screen

A screen is done only when all visible controls behave correctly; all required states are handled; privacy and financial invariants pass tests; typecheck/lint/relevant tests pass; Android screenshot capture and reference comparison are recorded; and no known visual mismatch is hidden. A CI pass alone is not visual sign-off.
