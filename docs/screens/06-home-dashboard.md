# 06 — Home / Dashboard

**Reference position:** Row 2, column 1.  
**Route contract:** `/home`.  
**Tab:** Home (selected).  
**Purpose:** Give the user a fast, accurate snapshot of confirmed finances and obvious next actions.

## Visual composition

1. Black canvas with Android status bar.
2. Compact header: lowercase `scout.` wordmark left; outline notification bell right.
3. Large balance amount (reference fixture ₹12,450) with a small eye/visibility icon immediately beside it.
4. Small comparison line beneath (reference fixture: upward indicator and `+12% vs last month`). Use restrained functional green only for a real positive comparison.
5. Minimal thin monochrome line chart with subtle dark area/fade beneath; no axes/grid clutter unless needed for legibility.
6. Range selector row: `1D`, `1W`, `1M`, `3M`, `1Y`. Selected range is a subtle dark pill/outlined surface.
7. Pending review card: small icon tile, title `Review 2 transactions`, supporting copy `These expenses need your approval.`, right arrow.
8. Section title `Quick actions`.
9. Four evenly spaced compact icon actions: `Add expense`, `Set budget`, `New goal`, `View more`.
10. Five-item bottom navigation: Home, Activity, Social, Budgets, Profile; Home active.

Preserve the reference's vertical rhythm and dense-but-calm content. Do not add generic financial widgets, onboarding banners, promotional cards, or invented account-connect prompts.

## Every control

| Element | Interaction | Required result |
|---|---|---|
| Notification bell | Tap | Open authenticated Notifications route/inbox. If notifications are not implemented, do not render a tappable fake bell; show only when route is real. |
| Balance eye | Tap | Toggle masking of private balance values. Persist preference locally if approved; mask all balance values on this screen consistently. |
| Chart range 1D/1W/1M/3M/1Y | Tap | Recompute chart buckets from the selected period using confirmed eligible records. Update selected chip and accessible range label. |
| Chart | Touch/drag if interactive | Reveal a point/date/value tooltip only if implemented; otherwise chart is decorative and must not imply an interactive affordance. |
| Pending review card | Tap | Open review queue/Screen 07. It is a non-blocking entry point, never an auto-approval. |
| Add expense | Tap | Open manual expense form. A manual entry is user-created and may be confirmed immediately after save. |
| Set budget | Tap | Open budget create/list flow; do not silently overwrite an existing budget. |
| New goal | Tap | Open create savings goal flow. |
| View more | Tap | Open the defined Activity/all-transactions destination or a real Home details route. Never leave it inert. |
| Bottom tabs | Tap | Switch to the selected root tab, preserving expected tab state. |

## Financial calculations

- Main balance is derived from the user's selected account scope and confirmed ledger records only. The exact balance definition must be consistent with finance domain rules.
- Pending and ignored detected candidates are excluded from balance, chart, month comparison, budgets and recent confirmed totals.
- Transfers between the user's own accounts do not count as income or expenses. Avoid double-counting transfer pairs.
- Chart range changes date boundaries and bucket aggregation; all currency grouping must be explicit. Do not add unlike currencies.
- Month-over-month comparison must compare equivalent periods and use a defined zero-baseline behavior. If no comparable prior period exists, omit comparison rather than fabricate a percentage.
- Use integer minor units for all calculations. Format INR using paise-safe money utilities.
- If no records exist, show a deliberate empty chart/summary state, not sample values.

## Pending review card

- Count is the current number of pending review candidates for the signed-in owner.
- Singular/plural copy must be correct.
- If count is zero, hide the card or replace it with a neutral empty prompt only if that exact state is designed; never show stale count.
- Opening review never changes candidate status.
- Pending card may be visible on app entry but must not block Home or trap navigation.

## States

- Initial local database hydration.
- Populated dashboard.
- Empty finance history.
- Balance hidden.
- No pending candidates.
- Pending candidates present.
- Offline with local data (show stale/offline status only when meaningful).
- Database/calculation error with retry; never show zero as if it were a real balance after a failed query.
- Session expired/account switched: clear all protected values before rendering new identity.

## Navigation and scrolling

- Bottom tabs stay anchored above Android navigation/safe-area region.
- Main content scrolls; tab bar remains fixed.
- Home is the default destination after completed onboarding and valid session.
- Notification route and quick actions must use real routes and preserve tab state on return.

## Accessibility

- Balance eye announces Hide balance/Show balance.
- Chart exposes a text summary or accessible data points, not only a visual line.
- Range chips expose selected state.
- Quick actions have text labels and touch targets.
- Pending card announces count and action.
- Color is never the only signal for income/positive change.

## Acceptance checklist

- [ ] Header, balance, comparison, chart, range chips, pending card, quick actions and tab bar match reference.
- [ ] All values derive from owner-scoped confirmed data.
- [ ] Masking works consistently.
- [ ] Each range changes real chart data.
- [ ] Every quick action and tab navigates correctly.
- [ ] Pending review remains non-blocking and excluded from totals.
- [ ] Empty/offline/error/account-switch states verified.
- [ ] Screenshot overlay/difference review recorded.
