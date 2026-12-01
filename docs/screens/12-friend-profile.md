# 12 — Friend Profile

**Reference position:** Row 3, column 2.  
**Route contract:** `/social/profile/:username`.  
**Tab:** Social content area; bottom navigation remains visible with Social selected unless the final route design explicitly preserves the current tab context.  
**Purpose:** View another user's public/profile-approved identity and content, and manage the relationship safely.

## Visual composition

- Black canvas with back chevron upper-left.
- Centered circular avatar with initial/photo.
- Display name (reference: `rohan`) and username (reference: `@rohan`) centered.
- Three compact metric columns beneath identity.
- Full-width mutual-friend action button with states: Add Friend, Requested, Accept Request, Friends, and Add Friend after removal.
- Purchase posts section showing only posts explicitly shared with the viewer. Do not expose private Goals or transaction activity.
- Vertical list of the user's posts/content below; each row has avatar, name, content summary and overflow menu.
- Bottom five-tab navigation with Social selected.

## Critical privacy override

The reference illustrates `128 Posts`, `12.4K Spent`, and `₹45K Saved`. Those spending/savings aggregates are private financial information under Scout's privacy model. **Do not display them by default.** The profile may show public post count, and may show a spending/savings metric only if the profile owner explicitly opted into that exact metric, audience, currency, period and ongoing visibility. If no explicit share exists, render a neutral non-financial metric or omit the metric slot while preserving layout balance. Never infer permission from friendship/following.

## Controls and behavior

| Element | Interaction | Required result |
|---|---|---|
| Back chevron/system back | Tap/back | Return to prior social screen and preserve feed position. |
| Avatar/name | Tap | No action unless a separate avatar viewer is intentionally supported. |
| Friend button | Tap | Execute the mutual-friend state machine: Add Friend, Requested, Accept Request, Friends. Both users must accept before friendship exists. Support cancel/reject/remove/block. |
| Activity tab | Tap | Show only posts/activity the profile owner explicitly shared with this viewer. |
| Goals tab | Tap | Show only goals explicitly shared with this viewer; otherwise show a private/unavailable state, never private goal amounts. |
| Post row | Tap | Open post detail with exact authorized fields. |
| Post overflow | Tap | Hide/report/block as allowed; do not expose owner-only edit/delete actions. |
| Bottom tabs | Tap | Switch root tab. |

## Profile and relationship rules

- Username lookup must be exact/normalized and server-authorized.
- A profile may be undiscoverable, blocked, deleted, suspended or restricted. Handle each state without leaking private metadata.
- Friend request states must be explicit and idempotent.
- If a request is pending, tapping again must not send duplicates.
- Remove/unfriend/block actions require confirmation where they materially change access.
- Blocking prevents future profile/content access according to policy and must be enforced server-side.
- Post count counts only posts visible to this viewer or a clearly defined public count; do not reveal hidden content counts if that itself is private.
- Spending/savings metrics are absent unless explicitly shared with this viewer. Do not show zero as a substitute for private.
- Do not expose transaction list, account balances, debt, income, or private goal progress.

## States

- Loading profile.
- Visible profile with allowed fields.
- Relationship not connected.
- Request sent/pending.
- Friends/connected.
- Blocked by me / blocked by user (neutral unavailable state).
- Profile private/unavailable/deleted/restricted.
- No shared posts.
- No shared goals.
- Error/offline.
- Session expired.

## Navigation

- Back returns to prior feed/search/request list.
- Profile content opens post detail only.
- Relationship action updates in place after confirmed mutation.
- Bottom navigation remains available as in reference.

## Accessibility

- Identity name and username announced together.
- Relationship button announces current state.
- Activity/Goals tabs expose selected state.
- Metric labels explain exactly what is shared and period/currency.
- Avoid color-only relationship states.

## Acceptance checklist

- [ ] Avatar, identity, metrics area, relationship action, tabs, content list and tab bar match.
- [ ] Private financial metrics are hidden unless explicitly shared.
- [ ] Mutual-friend state uses Add Friend / Requested / Accept Request / Friends; no follower model or duplicate requests.
- [ ] Block/report and private/deleted states are safe.
- [ ] Only viewer-authorized posts/goals are visible.
