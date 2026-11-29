# 01 — Welcome Back / Login

**Reference position:** Row 1, column 1.  
**Route contract:** `/login` (signed-out auth stack).  
**Primary purpose:** Authenticate an existing Scout account using email/password or Google.  
**Access:** Public route; successful authentication moves to onboarding if incomplete, otherwise Home. No guest route exists.

## Visual composition (top to bottom)

1. Full black canvas. Android system status bar remains native and uses a dark appearance.
2. Centered lowercase `scout.` wordmark in the upper portion. Keep its scale and baseline consistent with Sign Up.
3. Small centered muted uppercase tagline: `KNOW YOUR MONEY.`
4. A generous vertical gap, then left-aligned heading `Welcome back.`
5. Supporting line: `Log in to your Scout account.`
6. Label `Email address`, then a full-width outlined input with placeholder `you@example.com`.
7. Label `Password`, then a full-width secure input with placeholder `Enter a password`.
8. Full-width white primary button `Log in`.
9. Thin horizontal separator with centered `or`.
10. Full-width near-black outlined Google button with official Google G mark and label `Continue with Google`.
11. Centered low-emphasis `Forgot password?` action.
12. Thin divider and bottom-centered `New to Scout? Create account` action.

Do not add a welcome illustration, social proof, marketing cards, extra fields, guest CTA, or additional providers.

## Controls and exact behavior

| Element | Interaction | Required result |
|---|---|---|
| Email input | Focus/type/paste | Accept email text; preserve text when password validation fails. Keyboard uses email layout, no autocorrect, appropriate capitalization off. |
| Password input | Focus/type | Secure entry; no autocorrect; preserve value on recoverable network failure. |
| Password visibility icon (if present in the actual field component) | Tap | Toggle secure text only; do not clear or submit the password. Keep the icon inside the field and visually quiet. |
| Log in | Tap | Validate locally, disable duplicate submissions, call the configured auth adapter once, show loading state, then route only on a real valid session. |
| Continue with Google | Tap | Start the configured Google OAuth flow. Return/cancel/error must be handled. Never treat button press as successful auth. |
| Forgot password? | Tap | Navigate to Screen 05 with a back path to Login. Do not expose whether an email exists. |
| Create account | Tap | Navigate to Screen 02. |

## Validation and authentication rules

- Email is required and must pass normalized email validation. Trim surrounding whitespace and normalize case consistently with the auth adapter.
- Password is required. Do not log, persist in plaintext, or include it in error telemetry.
- Empty fields show a compact inline error associated with the field. Invalid email is explained beside/below the email field.
- Wrong credentials produce a generic safe message; do not reveal whether the email is registered.
- Network/provider errors show a retryable message and leave entered email intact.
- During submit, disable the primary action and prevent double taps. Show progress without changing the page geometry unnecessarily.
- A returned session must pass the route/session guard. A failed/expired/invalid session never opens protected tabs.
- Google account linking/merging must follow the approved identity flow. Never merge accounts only because an unverified email string matches.

## States

- **Initial:** all fields empty; buttons enabled.
- **Focused:** consistent border/focus treatment; no layout jump.
- **Validation error:** field-level message; values retained except never echo password into error text.
- **Submitting:** primary button loading/disabled; Google action also disabled while auth operation is active.
- **Provider cancellation:** return to this screen with no false error if user intentionally cancelled.
- **Provider/network error:** concise message and retry path.
- **Authenticated:** route to onboarding or Home according to persisted completion state.
- **Offline:** allow text entry; explain sign-in cannot complete offline unless a valid cached session flow is explicitly supported by auth policy. Never bypass auth.

## Navigation/back behavior

- Android system back stays within signed-out auth navigation; from Login it must not expose a protected screen.
- Create Account and Recovery return to Login.
- Successful auth is the only path from this screen into protected app content.
- Deep links into protected routes while signed out redirect to Login/Welcome and retain only a safe post-auth destination.

## Accessibility and keyboard

- Inputs have persistent programmatic labels and correct email/password semantics.
- Password visibility control has a screen-reader label that changes between Show password and Hide password.
- Buttons expose disabled/loading state and minimum accessible touch area.
- Keyboard must not cover the focused field or primary action. Use scroll/keyboard insets rather than shrinking text.
- Support font scaling without clipping the bottom CTA; scroll when needed.

## Acceptance checklist

- [ ] Screenshot composition matches reference wordmark, tagline, heading, labels, fields, buttons, separators and bottom link.
- [ ] Email/password login uses real configured adapter and session guard.
- [ ] Google OAuth handles success, cancellation, provider error and callback safely.
- [ ] All validation, loading, retry and offline states work.
- [ ] No guest or fake-success path exists.
- [ ] Android keyboard, back button, screen reader and large text are verified.
- [ ] Screenshot comparison at the same viewport is recorded.
