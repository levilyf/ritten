# 02 — Create Account / Sign Up

**Reference position:** Row 1, column 2.  
**Route contract:** `/signup`.  
**Purpose:** Create a Scout identity with display name, email and password, or begin Google sign-up.

## Visual composition

- Reuse the Login screen's exact black background, centered lowercase `scout.` wordmark and `KNOW YOUR MONEY.` tagline.
- Left-aligned heading: `Create account.`
- Supporting copy on two short lines: `Join Scout and take control of your finances.`
- Three vertically stacked labelled fields in this order: Name, Email address, Password.
- Name placeholder: `Your name`; email placeholder: `you@example.com`; password placeholder: `Create a password`.
- Full-width white `Sign up` button.
- Thin `or` separator.
- Full-width outlined `Continue with Google` button with official Google mark.
- Bottom text action: `Already have an account? Log in`.
- Maintain the same field heights, borders, text sizes, button dimensions, spacing and horizontal alignment as Login. The extra field changes vertical distribution only as required to fit; do not compress controls illegibly.

## Controls and behavior

| Element | Interaction | Required result |
|---|---|---|
| Name | Type/paste | Store as display-name input; trim outer whitespace; reject empty/whitespace-only values. Do not silently convert it into a username. |
| Email | Type/paste | Email keyboard; lowercase/trim normalization for provider request; inline format validation. |
| Password | Type | Secure input; show concise password requirements before/near submit; visibility toggle if shared field includes it. |
| Sign up | Tap | Validate all fields; submit exactly once through configured auth adapter; preserve name/email on recoverable failure. |
| Continue with Google | Tap | Start approved Google OAuth flow. New identity may require profile onboarding; existing identity follows normal login route. |
| Log in | Tap | Return to Login without losing any external app state. |

## Registration rules

- Name, email and password are required for email/password sign-up.
- Password requirements must match the actual identity provider policy. Do not display a rule that the provider does not enforce.
- Duplicate email response must be safe and useful without disclosing account existence to unauthenticated observers beyond provider-approved behavior.
- The display name is passed as provider metadata where supported, then confirmed/edited in profile onboarding. It is not a public financial disclosure.
- Email verification policy is provider-configured. If verification is required, route to Screen 03 and do not manufacture an authenticated session.
- If provider returns a valid authenticated session without mandatory verification, route through the normal onboarding guard.
- Google sign-up must use the same Scout identity namespace as Google login. Account linking must be verified and user-controlled.
- Do not create a local profile marked complete merely because the auth provider accepted credentials.

## States

- Initial empty form.
- Field focus and inline validation.
- Password requirement hint.
- Submitting/loading with duplicate submission blocked.
- Existing-account/provider rejection.
- Network/offline failure with input retained.
- Verification required: show Screen 03 and the exact normalized email address.
- Registration completed/session issued: route to onboarding, not directly to finance if onboarding is incomplete.
- Google cancelled or failed: return to form and show truthful result.

## Navigation

- Login link returns to Screen 01.
- Email registration routes to Screen 03 only when verification is required by configured provider policy.
- Google OAuth callback routes to onboarding or Home using the same session guard.
- Android back returns to Login; it never opens protected routes.

## Accessibility

- Persistent labels, logical focus order Name → Email → Password → Sign up → Google → Login.
- Correct autofill hints for name, email and new password.
- Announce validation errors and submission state.
- Keyboard must not obscure the final CTA; screen scrolls while retaining the form's hierarchy.

## Acceptance checklist

- [ ] Exact three-field order and visible copy match reference.
- [ ] Name is persisted as display-name metadata, not silently conflated with username.
- [ ] Email/password registration calls the real adapter.
- [ ] Verification/session routing follows provider result.
- [ ] Google path handles callback, cancellation and errors.
- [ ] No fake session or fake success.
- [ ] Keyboard, font scaling and screenshot comparison verified.
