# 05 — Reset Your Password

**Reference position:** Row 1, column 5.  
**Route contract:** `/forgot-password`.  
**Purpose:** Request an account recovery link without revealing whether an account exists.

## Visual composition

- Black canvas, native Android status bar.
- Back chevron at top-left.
- Centered charcoal rounded-square icon well with white outline lock.
- Centered heading: `Reset your password`.
- Centered support copy: `Enter your email and we'll send you a reset link.`
- Left-aligned `Email address` label and full-width outlined field; placeholder `you@example.com`.
- Full-width white `Send link` button.
- Centered quiet `Back to login` action.
- Large intentional negative space. No logo, tabs, decorative cards or extra copy.

## Controls

| Element | Interaction | Required result |
|---|---|---|
| Back chevron | Tap/system back | Return to previous auth screen. |
| Email field | Type/paste | Email keyboard, no autocorrect, normalized on submit. |
| Send link | Tap | Validate email, call real provider recovery endpoint, show loading and safe result. |
| Back to login | Tap | Navigate to Login. |

## Security and behavior

- Email is required and must pass syntax validation.
- Use the configured provider's password recovery method and an approved deep-link redirect.
- Always show a non-enumerating response such as: `If an account matches, we sent a reset link.` Do not say “email not found”.
- A provider/network failure may be shown as a generic retryable error; never reveal account existence.
- Do not claim a link was sent until provider confirms request acceptance. The user-facing confirmation remains non-enumerating.
- Rate-limit repeated requests and respect provider limits.
- Password reset completion is a separate route (`/reset-password`) not depicted in this reference. It must validate the deep link, allow a new password, enforce provider policy, and return to Login after success.
- Never collect or log the reset token in analytics or crash reports.

## States

- Empty form.
- Focused/typed email.
- Invalid email.
- Sending.
- Accepted request with neutral message.
- Rate-limited.
- Offline/provider failure with retry.
- App opened from invalid/expired recovery link (handled on reset-completion route).

## Navigation

- Back and Back to login both return to Login.
- Recovery deep link opens reset completion, not a protected Home route.
- Successful password update invalidates/refreshes sessions according to provider policy and routes to Login.

## Accessibility

- Lock icon is decorative; heading provides meaning.
- Email field label is persistent.
- Errors and confirmation are announced.
- Keyboard never obscures Send link; screen scrolls if required.

## Acceptance checklist

- [ ] Icon, heading, supporting copy, field, button and return link match reference.
- [ ] Recovery uses a real provider request and approved redirect.
- [ ] Response does not enumerate accounts.
- [ ] Rate limit, network and invalid-link cases are handled.
- [ ] No fake success or token leakage.
- [ ] Android back/keyboard/accessibility verified.
