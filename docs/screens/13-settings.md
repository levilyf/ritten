# 13 — Settings

**Reference position:** Row 3, column 3.  
**Route contract:** `/settings` (entered from Profile tab).  
**Tab:** Profile active in bottom navigation.  
**Purpose:** Central place to open account preferences and safety controls.

## Visual composition

- Black canvas, title `Settings` at upper-left.
- Identity row inside a rounded charcoal card: circular avatar, display name (reference: Rohan Patel), username (@rohan), right chevron.
- Below, a single rounded grouped list of six rows:
  1. Privacy & Security
  2. Notifications
  3. Appearance
  4. Currency (INR)
  5. Help & Support
  6. About Scout
- Each row: small consistent outline icon at left, label, right chevron; thin subtle separators where visible.
- Five-tab bottom navigation with Profile active.

## Controls and destinations

| Row | Tap behavior | Destination/contract |
|---|---|---|
| Profile identity row | Open profile details/edit | `/settings/personal` or approved profile route. Edit display name, username and avatar only through real persisted profile flow. |
| Privacy & Security | Open privacy/security hub | `/settings/privacy` or `/settings/security`. Explain private defaults, sessions, sharing permissions and blocked users. |
| Notifications | Open notification preferences | `/settings/notifications`. Per-category controls with actual OS permission state; no silent permission prompt. |
| Appearance | Open theme preference | `/settings/appearance`. Dark reference is default. Any light theme must be deliberately designed; do not invert colors mechanically. |
| Currency (INR) | Open currency selection | `/settings/currency`. Display currency setting only; never rewrite historical transaction amounts. |
| Help & Support | Open Screen 14 | `/support`. |
| About Scout | Open about/legal/licenses | `/settings/about` or approved about route. Show version/build and open licenses/legal content. |

## Behavior rules

- Every row is a real navigation target. No decorative/inert settings rows.
- Row press feedback is subtle and consistent; full row is tappable.
- Back returns to Profile tab without resetting the selected tab.
- Profile identity must hydrate from the authenticated user's profile, never hardcoded Rohan fixture.
- Notification preferences may be configured in-app without OS permission; request runtime permission only when the feature needs it and after explaining why.
- Privacy settings must expose current sharing state and revocation path; do not bury it.
- Appearance selection persists locally and applies across screens. Default remains the approved dark reference.
- Currency display setting cannot mutate transaction values or silently convert balances.
- About page includes accurate app version; never hardcode stale version text if build metadata is available.

## States

- Loading current profile/preferences.
- Fully populated settings.
- Profile image missing.
- Preference save in progress/success/failure.
- Offline with locally available preferences.
- Account/session expired.
- Unsupported setting unavailable: show truthful explanation, not a fake toggle.

## Accessibility

- Full row touch target and button semantics.
- Icon decorative when row text conveys meaning.
- Chevron does not become a separate focus stop.
- Current currency/theme values are announced.
- Screen reader focus follows top-to-bottom row order.

## Acceptance checklist

- [ ] Identity card and six rows match exact order and hierarchy.
- [ ] Every row opens a functioning destination.
- [ ] Profile data is account-backed.
- [ ] Theme/currency/privacy/notification settings persist correctly.
- [ ] Bottom navigation Profile state remains correct.
- [ ] No silent permission request or fake control.
