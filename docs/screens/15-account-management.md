# 15 — Account Management

**Reference position:** Row 3, column 5.  
**Route contract:** `/account` (or account lifecycle routes from Settings).  
**Entry:** Profile/Settings.  
**Purpose:** Let the authenticated owner export their data, initiate account deletion, or sign out.

## Visual composition

- Black canvas; title `Account` at top-left.
- One rounded charcoal action group containing:
  - Export icon + `Export Your Data`
  - Destructive red trash icon + `Delete Account`
- Separate full-width dark outlined `Sign Out` button beneath.
- Small muted app version label centered near the bottom (reference `v1.0.0`).
- No bottom navigation in the reference.

## Controls and behavior

| Element | Interaction | Required result |
|---|---|---|
| Export Your Data | Tap | Open export scope/format explanation, then generate a real owner-scoped export. Show progress and result only after file creation succeeds. |
| Delete Account | Tap | Open a destructive lifecycle explanation and confirmation flow; require re-authentication and explicit final confirmation. |
| Sign Out | Tap | Show confirmation if unsaved work/session policy requires it; then invalidate session, clear protected in-memory state and route to Login. |
| Version label | Tap | No action unless a real diagnostics/about route is explicitly provided. |

## Export contract

- Explain which data is included and excluded before export.
- Export only the current authenticated owner's data.
- Include supported profile, account, category, transaction, budget, goal, post and preference data according to approved export schema.
- Never include auth secrets, provider tokens, raw SMS/notification text, another user's data, or internal server credentials.
- Use a safe file location and Android share sheet/document picker.
- Do not mark export complete until the file exists and is readable.
- Handle cancellation separately from failure.
- If export is partial, name exactly which sections were omitted.

## Account deletion contract

- Deletion is destructive and cannot be a one-tap action.
- Explain impact: sign-in identity, local data, remote finance/social data, posts, comments, friend relationships, backups and retention exceptions.
- Require fresh re-authentication according to provider policy.
- Require explicit final confirmation (e.g. type a confirmation phrase or a second confirm step).
- Show request/submission state and final server-confirmed status. A queued request is not the same as completed deletion.
- Respect legal retention obligations and explain any exception; do not invent retention promises.
- Clear local protected data only at the correct stage of the approved deletion state machine. Do not leave the user in an ambiguous half-deleted session.
- If deletion service is not implemented, clearly disclose that action is unavailable; do not show a fake success dialog.

## Sign-out contract

- Invalidate/revoke active session using auth adapter.
- Clear in-memory financial/social/profile caches, query caches, navigation history and pending private UI state.
- Keep account-partitioned local SQLite data protected; do not accidentally display it to next user.
- Route to Login/Welcome after successful sign-out.
- If offline sign-out is supported, locally clear the session immediately and safely queue remote revocation; otherwise explain the limitation. Never claim server revocation completed while offline.

## States

- Default account page.
- Export preparing, ready, cancelled, failed.
- Delete explanation, re-authentication, final confirmation, request pending, completed, failed.
- Sign-out confirmation, signing out, signed out, failure.
- Offline with local-only limitations.
- Session expired.
- Version/build metadata loading if dynamic.

## Navigation

- Account page is a secondary destination from Profile/Settings.
- Back returns to Settings/Profile.
- Successful sign-out clears stack and returns to signed-out auth root.
- Successful deletion follows provider/server lifecycle and must not return to a protected route.

## Accessibility and safety

- Delete Account is visually destructive but remains readable; red is functional only.
- Export and Sign Out have clear labels and state announcements.
- Confirmation dialog focuses the safe cancel action by default where platform conventions allow.
- Destructive confirmation cannot be triggered by accidental double tap.
- Version label is metadata, not an interactive control.

## Acceptance checklist

- [ ] Layout and three visible actions match reference.
- [ ] Export is real, scoped, and safely shared.
- [ ] Deletion requires explanation, re-auth and explicit confirmation.
- [ ] Sign out invalidates session and clears protected state.
- [ ] No fake export/deletion/sign-out success.
- [ ] Offline, cancellation, error and session-expiry paths verified.
