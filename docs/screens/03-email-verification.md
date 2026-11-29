# 03 — Verify Email

**Reference position:** Row 1, column 3.  
**Route contract:** `/verify-email`.  
**Purpose:** Explain and complete email verification after a registration that requires it.

## Visual composition

- Black full-screen canvas, native Android status bar.
- Small back chevron at the top-left with generous empty space below.
- Centered elevated charcoal rounded-square icon well; thin white outline envelope icon.
- Centered heading: `Verify your email`.
- Centered two-line supporting copy: `We've sent a verification link to` followed by the normalized address (reference example: `you@example.com`).
- Large white full-width `Open Email App` button positioned below the explanatory block.
- Quiet centered resend line with countdown, reference style `Resend link in 00:57`.
- No bottom navigation, no wordmark, no extra marketing content.

## Controls

| Element | Interaction | Required result |
|---|---|---|
| Back chevron | Tap/system back | Return to the preceding auth step without marking verification complete. |
| Open Email App | Tap | Open the platform email app chooser or default email app via supported Android intent. If no handler exists, show a clear fallback with the address and resend action. |
| Resend link | Tap when cooldown is zero | Call provider resend endpoint once; start cooldown only after provider confirms request accepted. |
| Countdown | Passive | Show remaining cooldown; never imply a message was sent just because timer elapsed. |
| Verified callback/check (not visually prominent in reference) | Resume app/open link/check state | Refresh provider identity/session and continue only when provider confirms verified identity. |

## Verification logic

- Screen is shown only when provider policy requires email verification.
- Email address shown is the exact normalized address used in registration; do not expose another account's address.
- Resend requests are rate-limited. Disable while request is running and while cooldown remains.
- Cooldown must be based on a monotonic/local elapsed timer while screen is mounted; re-check server/provider eligibility after app resume.
- Do not hardcode a successful resend countdown. If provider returns rate-limit metadata, respect it.
- App-link/deep-link callback must validate state/nonce and provider result before changing auth state.
- A verified email alone does not automatically mean onboarding is complete.
- If verification does not return an active session, route to Login with a neutral confirmation; do not fabricate one.
- Do not display a “sent” confirmation until provider confirms that it accepted the resend request.

## States

- Waiting for verification.
- Opening email app.
- No email app installed: explain and keep resend/check options.
- Resend in progress.
- Cooldown active.
- Provider rate limit.
- Network failure.
- Verified with valid session.
- Verified but session missing/expired.
- App resumed without verification.

## Navigation and platform behavior

- Back returns to Sign Up.
- Successful verification routes to onboarding or Login depending on provider session.
- Android back matches the back chevron.
- Handle app background/resume while the user opens their inbox. On resume, refresh verification state without forcing the user to tap a misleading success button.
- No bottom tab bar.

## Accessibility

- Envelope icon is decorative unless it conveys a named status; heading announces the purpose.
- Address is readable and selectable if useful, but not a button.
- Countdown changes should not be announced every second; announce only when resend becomes available.
- Buttons have clear labels and adequate touch size.

## Acceptance checklist

- [ ] Composition and vertical negative space match reference.
- [ ] Email is correct and safely scoped to the pending registration.
- [ ] Email app opens using Android-supported behavior.
- [ ] Resend is provider-backed, rate-limited and truthful.
- [ ] Verification deep link/session refresh is validated.
- [ ] No false verified/sent state.
- [ ] Back, resume and offline cases tested.
