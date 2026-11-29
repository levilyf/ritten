# 14 — Support / Help

**Reference position:** Row 3, column 4.  
**Route contract:** `/support`.  
**Entry:** Settings → Help & Support.  
**Purpose:** Give the user clear paths to self-service help, contact, bug reporting and legal terms.

## Visual composition

- Black canvas with back chevron at top-left.
- Large centered outline headset icon, no filled colorful illustration.
- Centered heading `Need help?`
- Centered two-line description: `Find answers to common questions or get in touch with us.`
- One rounded elevated list with four rows:
  1. FAQs
  2. Contact Support
  3. Report a Bug
  4. Terms & Conditions
- Each row has a small outline icon, label, right chevron and subtle separators.
- No bottom navigation in the reference. Preserve this focused secondary-page composition.

## Controls and destinations

| Row | Tap behavior | Required result |
|---|---|---|
| Back | Tap/system back | Return to Settings, preserving prior scroll/tab state. |
| FAQs | Tap | Open an in-app FAQ index/article view with searchable, maintained content. |
| Contact Support | Tap | Open the approved support contact route (form or verified address). Never invent an email address or URL. |
| Report a Bug | Tap | Open bug report form with category, description and optional user-approved diagnostic attachment. |
| Terms & Conditions | Tap | Open current Terms of Service legal document, scrollable and versioned. |

## Support form behavior

- FAQ: categories and articles load from maintained local/remote content; loading/empty/error states must be honest.
- Contact: collect only required details; use authenticated account identity where appropriate but let user review before sending.
- Bug report: description required; optional steps to reproduce and app version; diagnostics must be previewed and scrubbed of tokens, financial records, raw messages and personal secrets.
- Submit action shows loading and only confirms after a real support service accepts it.
- If support endpoint is not configured, clearly state support submission is unavailable and provide only verified alternatives. Do not display fake “sent”.
- Terms page must show document version/effective date from actual legal content; no fabricated legal copy.

## States

- Default help landing page.
- FAQ loading, populated, no results, article detail, error/offline.
- Contact form editing, validation, sending, success, failure.
- Bug report editing, validation, optional diagnostics consent, sending, success, failure.
- Terms loading, populated, unavailable/error.
- Offline: local FAQ/legal cache may be displayed with version/date; support submission waits for connection.

## Navigation

- Back returns to Settings.
- FAQ/contact/bug/legal destinations are child routes; back returns to Help.
- After successful submission, show a reference/confirmation only if returned by the real support service.
- No bottom tab bar.

## Accessibility and privacy

- Headset icon is decorative; heading communicates purpose.
- Every list row is a single accessible button.
- Form fields have labels, error announcements and proper keyboard types.
- Diagnostics opt-in must be explicit. Never attach transaction database, raw SMS, auth tokens or private social content by default.
- Legal content is readable with scalable text.

## Acceptance checklist

- [ ] Icon, heading, description and four-row list match reference.
- [ ] Every row opens a real destination.
- [ ] No invented support email/contact URL.
- [ ] Bug report diagnostics are opt-in and scrubbed.
- [ ] Submit success is provider-backed.
- [ ] Offline/error/legal-version states are truthful.
