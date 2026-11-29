# 09 — Budgets

**Reference position:** Row 2, column 4.  
**Route contract:** `/budgets`.  
**Tab:** Budgets (selected).  
**Purpose:** Show the current budget limit, remaining amount and category-level allocations.

## Visual composition

- Black canvas, title `Budgets` at top-left.
- Main rounded elevated card labelled `Monthly Budget`.
- Large total limit below label (reference fixture ₹25,000).
- Horizontal rounded progress track with a light fill representing the used portion (reference: about 30% used).
- Supporting line under track: `₹17,500 left · 70%` (reference fixture).
- Section heading `Categories`.
- Compact category rows: icon tile, category name, secondary date/period label if present, right-aligned spent/limit values.
- Reference visible rows: Food & Dining ₹4,200 / ₹6,000; Shopping ₹3,100 / ₹5,000; Travel ₹0 / ₹8,000.
- Centered `View all →` action beneath visible rows.
- Five-tab navigation with Budgets active.

## Controls and behavior

| Element | Interaction | Required result |
|---|---|---|
| Monthly Budget card | Tap | Open monthly budget detail/edit route if supported. |
| Category row | Tap | Open category budget detail with limit, confirmed spending, period and matching transactions. |
| View all | Tap | Open complete category/budget list, preserving selected month. |
| Bottom tabs | Tap | Switch root tab. |
| Create/edit action | Expose through the budget list/detail flow | Create or update a budget; do not silently replace an existing limit. |

## Calculations

- All budget progress is based on confirmed expense transactions in the budget's currency and period.
- Pending and ignored detections never count.
- Income and transfers never count as spending.
- Category spend is sum of eligible confirmed expenses assigned to that category.
- Remaining = limit minus eligible spend; show overspent state if negative rather than clamp away the fact.
- Used percentage = spent / limit × 100. Define zero-limit behavior explicitly (no divide-by-zero).
- Progress fill is clamped visually to 0–100%, while numeric overspend remains visible.
- Values in the reference are fixtures. Their visible category rows do not necessarily enumerate every category, so do not force the category sum to equal the overall summary unless the underlying fixture data is made internally consistent.
- Weekly/monthly calendar boundaries and timezone behavior must follow the shared budget domain calculation. Never calculate with floating-point money.

## States

- Loading summary and category rows.
- Populated month.
- No monthly budget configured: clear empty state and Create budget action.
- No categories configured.
- Category has no spending (zero progress).
- Budget at limit.
- Overspent budget with meaningful over-limit text and restrained warning color.
- Offline with locally stored budget data.
- Calculation/database error with retry.
- No data for selected period.

## Navigation

- Budgets is a primary tab.
- View all/category details are child routes and back returns to Budgets with month/scroll position intact.
- Budget create/edit is accessible from this area and Home quick action.
- Do not add another bottom tab.

## Accessibility

- Progress bar exposes numeric value, min/max and category name.
- Amounts are spoken with currency and semantic label (spent, limit, remaining).
- Do not communicate progress only through grey fill.
- Category icons are decorative if category text is present.

## Acceptance checklist

- [ ] Header, summary card, bar, remaining text, category rows, View all and tab bar match reference.
- [ ] All amounts derive from confirmed expense data.
- [ ] Correct calendar period, currency and category filtering.
- [ ] Pending/ignored/income/transfers excluded.
- [ ] Overspend and zero-budget cases are safe.
- [ ] Empty/offline/error states and child navigation verified.
