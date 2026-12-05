# Scout email-link verification setup

Scout uses Supabase's built-in confirmation email. Keep custom SMTP disabled and keep the default Confirm signup template.

## Supabase dashboard

1. Open Authentication → URL Configuration.
2. Add this Redirect URL pattern: `scout://**`
3. Save.

The app passes `scout://auth/callback` as the signup redirect. The allow-list pattern permits this callback.

## Signup flow

1. User signs up with email and password.
2. Supabase sends its standard confirmation-link email.
3. User opens the email on the same device and taps Confirm your email address.
4. Android opens Scout at `scout://auth/callback`.
5. Scout exchanges the PKCE code, verifies the email-confirmed user, and stores the session in Expo SecureStore.
6. Scout continues to onboarding.

## Delivery limitation

Supabase's built-in SMTP is restricted to email addresses belonging to the project's organization team and has strict shared rate limits. For public signup, configure custom SMTP with a verified sender domain later. Do not disable email confirmation to bypass delivery restrictions.

## Test checklist

- Keep custom SMTP disabled.
- Add `scout://**` to Supabase Redirect URLs.
- Restart/rebuild Scout after pulling main.
- Sign up using an authorized test email.
- Open the newest confirmation email on the same Android device.
- Confirm Android opens Scout and the app proceeds to onboarding.
- Force-close and reopen Scout; confirm the session persists.
