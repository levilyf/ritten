# 10 — Savings / Goals

**Reference position:** Row 2, column 5.  
**Route contract:** `/goals` (visual reference label is Savings).  
**Tab:** Budgets tab is selected in the reference bottom navigation. Savings is a destination within the finance area, not an additional sixth tab.  
**Purpose:** Track user-created savings goals and allocated contributions.

## Visual composition

- Black canvas; title `Savings` top-left and outline notification bell top-right.
- First elevated rounded goal card. Reference title `Europe Trip ✈`.
- Prominent saved/target pair: reference `₹80,000 / ₹1,50,000`.
- Thin progress track; percentage right-aligned at the end of the track row (reference 54%).
- Full-width compact `＋ New Goal` action.
- Separate elevated summary card labelled `Your Savings`, large total (reference ₹12,000), restrained positive comparison (reference +20%) and minimal monochrome trend line.
- Small `View details →` action centered below summary.
- Five-tab navigation with Budgets active.

## Controls and behavior

| Element | Interaction | Required result |
|---|---|---|
| Goal card | Tap | Open goal detail with target, saved amount, progress, target date and contribution history. |
| Progress track | Passive | Visualize saved/target; accessible numeric value. |
| New Goal | Tap | Open create-goal form. |
| Notification bell | Tap | Open notification inbox only if implemented; otherwise do not present an inert action. |
| View details | Tap | Open savings overview/details with goal list and total breakdown. |
| Bottom tabs | Tap | Switch root tab. |
| Add contribution | Available from goal detail | Add a contribution to selected goal; never create an expense automatically. |

## Data and money rules

- Goal target and saved amount use integer minor units and one currency per goal.
- Progress = saved / target. Guard target <= 0. Numeric percentage is rounded consistently; progress fill clamps 0–100%, but overfunding should remain visible in amount.
- Contributions are allocations toward a goal, not expenses and not income.
- Do not double-count a contribution as an account transfer unless a real account movement is explicitly recorded as a separate transfer.
- Aggregate savings total must have a clearly defined meaning and be internally consistent. Do not copy the reference's example ₹12,000 into a real account when a goal fixture shows ₹80,000.
- The reference card's 80,000 / 150,000 and 54% are illustrative. Calculate from actual stored values; standard nearest-integer rounding of those exact amounts is 53%, so do not hardcode 54%.
- Positive trend is shown only when a comparable historical series exists; otherwise omit it.
- Goal name, target, currency and optional target date are user-owned data.

## States

- Loading goals.
- One or more goals.
- No goals: show a clear create-first-goal state.
- Goal at zero saved.
- Goal partially funded.
- Goal complete or overfunded.
- Add contribution in progress/success/failure.
- Offline local data.
- Database error with retry.
- No trend history: show no trend rather than fabricated line.

## Navigation

- Open from Budgets area and Home's New goal quick action.
- Goal detail returns to the same Savings list.
- New Goal returns to refreshed list after successful local persistence.
- Budgets tab remains active in bottom navigation.

## Accessibility

- Goal title and saved/target amounts are read together.
- Progress exposes percentage and values.
- New Goal is a labelled button, not icon-only.
- Trend chart has a text summary or is marked decorative when no meaningful data exists.

## Acceptance checklist

- [ ] Header, goal card, target/saved line, progress, New Goal, savings summary, trend and bottom nav match.
- [ ] Goal creation and contribution persist locally.
- [ ] Contributions are not expenses.
- [ ] Percentages are calculated, not hardcoded.
- [ ] Summary totals and trends are consistent with actual data.
- [ ] Empty/offline/error/completion states work.
