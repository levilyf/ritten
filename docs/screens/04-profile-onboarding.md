# 04 — Profile Onboarding

**Reference position:** Row 1, column 4.  
**Route contract:** `/onboarding/profile`.  
**Purpose:** Collect the minimum profile identity settings needed before entering the main app.

## Visual composition

- Black canvas with native Android status bar.
- Back chevron at upper-left.
- A slim multi-step progress indicator near the top: small horizontal track/dots, current step bright white, future steps subdued charcoal. Match the reference's low visual weight.
- Centered heading: `Welcome to Scout.`
- Centered subtitle: `Let's set up your profile.`
- Large centered circular avatar placeholder with camera glyph; dark layered circular surfaces, subtle outline.
- Small outlined pill/rounded action: `Change photo`.
- Left-aligned label `Username`, outlined field with an @ prefix or visible @ in placeholder (reference: `@rohan`).
- Left-aligned label `Currency`, outlined select displaying `INR (₹)` and a down chevron.
- Full-width white `Continue` button.
- No bottom navigation.

## Controls and behavior

| Element | Interaction | Required result |
|---|---|---|
| Back | Tap/system back | Return to prior onboarding step or auth flow; preserve already saved values. |
| Progress indicator | Passive | Communicate current position only; not a free-form navigation control unless step skipping is explicitly supported. |
| Avatar placeholder | Tap | Open image picker only if user taps the visible photo area or Change photo. |
| Change photo | Tap | Request Android photo picker; do not request broad storage access if system picker can provide a scoped URI. |
| Username | Type | Normalize according to documented username rules; check availability after debounce or explicit submit; show available/taken/invalid states. |
| Currency selector | Tap | Open a native-style bottom sheet/list of supported currencies. Do not show unsupported currency choices. |
| Continue | Tap | Validate username and currency; persist profile step; advance to next onboarding step. Disable while saving. |

## Data and validation

- Profile photo is optional. Empty avatar state remains visually intentional.
- Display name comes from sign-up metadata but is not the username. If display-name editing is part of the wider onboarding flow, keep it separate.
- Username must be unique server-side before final acceptance. A local-only availability check is advisory, not a uniqueness guarantee.
- Display username with a single @ prefix; do not store duplicated @ characters.
- Currency default may be INR for India-first onboarding. The selector must use the supported-currency registry, not an arbitrary hardcoded menu.
- Changing display currency must never convert/rewrite historical stored minor-unit amounts. Formatting/aggregation must respect each transaction's currency.
- User may leave optional avatar empty. Do not block Continue for missing photo.
- Username collision should preserve the typed candidate and offer retry.
- If availability service is offline, do not claim the username is reserved; explain that final availability cannot be confirmed.

## States

- Initial empty/default values.
- Avatar empty, selected, upload/persisting, failed.
- Username checking, available, taken, invalid, offline/unverified.
- Currency menu open, selected.
- Continue saving, save failed, success.
- Previously saved profile hydration.
- Session expired: clear protected view and route to auth.

## Navigation

- Continue advances to the next onboarding route defined by `ROUTE_INVENTORY.md`; do not assume this screen alone completes onboarding.
- Back preserves safe draft values.
- Main tabs appear only after onboarding completion.
- Android photo picker cancel returns to unchanged screen.

## Accessibility and keyboard

- Username input has label and hint explaining allowed format; @ prefix must not be read twice.
- Currency selector exposes current value and expanded state.
- Avatar action announces `Change profile photo`.
- Keep Continue visible above keyboard when possible; otherwise scroll to it.
- Progress indicator announces step count/current step accessibly.

## Acceptance checklist

- [ ] Reference layout, progress indicator, avatar, labels, fields and button match.
- [ ] Photo picker uses scoped Android selection and is optional.
- [ ] Username normalization and server uniqueness are correct.
- [ ] Currency selector lists supported values and never mutates stored money.
- [ ] Continue/back preserve state and enforce onboarding guard.
- [ ] Keyboard, accessibility and offline states verified.
