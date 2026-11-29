# 08 — Activity / Transactions

**Reference position:** Row 2, column 3.  
**Route contract:** `/activity`.  
**Tab:** Activity (selected).  
**Purpose:** Browse and find the user's confirmed financial activity.

## Visual composition

- Black canvas.
- Header title `Activity` aligned left; outline search icon aligned right.
- Horizontal filter chips immediately below: `All`, `Expenses`, `Income`, `Transfers`. All is selected initially.
- Vertical transaction list. Each row contains a left icon/avatar tile, central merchant/category label and date/time, and right-aligned amount.
- Keep row rhythm compact, icons consistent, amounts aligned on one right edge.
- Income uses restrained positive green plus a visible plus sign; all other amounts use primary white.
- Five-tab navigation at bottom: Home, Activity, Social, Budgets, Profile; Activity active.

Reference fixtures: Amazon India ₹1,499; Zomato ₹320; Cred ₹2,499; Salary +₹75,000; Netflix ₹149. These are examples only.

## Controls

| Element | Interaction | Required result |
|---|---|---|
| Search icon | Tap | Open search input/route with focus; preserve current list/filter when returning. |
| All chip | Tap | Show all supported transaction types, excluding pending/ignored from confirmed list unless an explicit review filter is added. |
| Expenses | Tap | Show confirmed expenses only. |
| Income | Tap | Show confirmed income only. |
| Transfers | Tap | Show confirmed transfer records; do not classify as income/expense. |
| Transaction row | Tap | Open transaction detail with full amount, type, category, account, date, notes and supported metadata. |
| Bottom tabs | Tap | Navigate to Home/Social/Budgets/Profile. |
| Add transaction entry point | Use the app's existing approved add action | Open type-specific manual entry. Do not invent an unshown floating button if it would change the reference composition. |

## List behavior

- Sort newest first by occurred-at timestamp; group by date using the user's locale/timezone.
- Keep merchant/category label and date metadata distinct.
- Right-align amounts using tabular numerals where available.
- Expense values are displayed as debits; income uses plus sign and functional positive treatment.
- If source/merchant is unknown, use a truthful category or generic label. Never invent Amazon/Zomato/Cred logos or merchant identity.
- Search must operate on fields actually stored (merchant/description when present, amount, date, category, account, currency). Do not claim merchant search if the schema lacks merchant text.
- Filters combine predictably; changing one chip resets incompatible filter state only when necessary and visibly.
- Empty results explain whether there are no transactions at all or no matches for the current filter/search.

## Data rules

- List only confirmed transactions by default.
- Pending and ignored candidates belong in review/ignored routes, not silently mixed with confirmed activity.
- Transfers remain transfers; paired account entries must not double-count spending.
- Amounts use integer minor units and correct currency. Do not aggregate mixed currencies into a single sum without conversion policy.
- Local SQLite is source of truth. Remote sync status is separate and must not block local reads.
- If a row is edited/deleted, update derived totals and list after the local transaction commits.

## States

- Loading skeleton preserving row geometry.
- Populated list.
- Empty first-use state with a relevant add action.
- Empty filter/search state with clear-filter action.
- Search active and query cleared.
- Offline with local data.
- Database error with retry; do not display fabricated zero rows.
- Session expired/account switched: clear list immediately.
- Pending/ignored are not displayed as confirmed transactions.

## Navigation and scroll

- Tab bar fixed at bottom.
- Search and detail are child routes; back returns to same scroll position and selected chip.
- Row detail returns to exact list state.
- Filter chips remain horizontally accessible on narrow screens; do not clip.

## Accessibility

- Search button label: Search transactions.
- Chips expose selected state.
- Transaction row announces merchant/category, type, date and amount in sensible order.
- Amount sign and currency are conveyed in text, not color alone.
- Use touch targets large enough even if visual icon tile is compact.

## Acceptance checklist

- [ ] Header, search, four filters, transaction rows and bottom nav match reference.
- [ ] Correct filter result sets and row navigation.
- [ ] Amounts are right-aligned and correctly formatted.
- [ ] Search only covers supported stored fields.
- [ ] Pending/ignored excluded; transfers remain separate.
- [ ] Loading/empty/error/offline/account-switch states verified.
