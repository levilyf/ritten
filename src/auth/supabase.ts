import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import type { AuthAdapter, AuthSession, AuthUser } from './contracts';
import { secureSessionStore } from './secureSession';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if ((url && !key) || (!url && key)) throw new Error('Supabase URL and publishable key must be configured together');

export function createSupabaseAuthAdapter(client: SupabaseClient): AuthAdapter {
  return {
    async signUp({ email, password, name }) {
      const { data, error } = await client.auth.signUp({ email, password, options: { data: name ? { display_name: name.trim() } : {} } });
      if (error) throw error;
      if (!data.user) throw new Error('Sign-up returned no user');
      return user(data.user);
    },
    async signIn({ email, password }) {
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (!data.user || !data.session) throw new Error('Sign-in returned no session');
      const result = session(data.user, data.session.expires_at);
      await secureSessionStore.set(result);
      return result;
    },
    async signInWithGoogle() {
      const redirectTo = Linking.createURL('auth/callback');
      const { data, error } = await client.auth.signInWithOAuth({ provider: 'google', options: { redirectTo, skipBrowserRedirect: true } });
      if (error) throw error;
      if (!data.url) throw new Error('Google OAuth returned no URL');
      const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
      if (result.type !== 'success' || !result.url) throw new Error('Google OAuth was cancelled or failed');
      const callback = new URL(result.url);
      const code = callback.searchParams.get('code');
      if (!code) throw new Error('Google OAuth callback missing code');
      const exchanged = await client.auth.exchangeCodeForSession(code);
      if (exchanged.error || !exchanged.data.user || !exchanged.data.session) throw exchanged.error ?? new Error('Google OAuth session exchange failed');
      const resultSession = session(exchanged.data.user, exchanged.data.session.expires_at);
      await secureSessionStore.set(resultSession);
      return resultSession;
    },
    async verifyIdentity() {
      const { data, error } = await client.auth.getUser();
      if (error) throw error;
      return user(data.user);
    },
    async resendVerification() {
      const { data } = await client.auth.getSession();
      if (!data.session?.user.email) throw new Error('No active email session');
      const { error } = await client.auth.resend({ type: 'signup', email: data.session.user.email });
      if (error) throw error;
    },
    async requestPasswordReset(email) {
      const { error } = await client.auth.resetPasswordForEmail(email);
      if (error) throw error;
    },
    async refreshSession() {
      const { data, error } = await client.auth.refreshSession();
      if (error) throw error;
      if (!data.session || !data.user) { await secureSessionStore.clear(); return null; }
      const result = session(data.user, data.session.expires_at);
      await secureSessionStore.set(result);
      return result;
    },
    async signOut() {
      const { error } = await client.auth.signOut();
      if (error) throw error;
      await secureSessionStore.clear();
    },
    async requestAccountDeletion() {
      throw new Error('Account deletion requires authorized Cloudflare deletion workflow');
    },
  };
}

export const supabaseClient = url && key ? createClient(url, key) : null;
export const supabaseAuthAdapter = supabaseClient ? createSupabaseAuthAdapter(supabaseClient) : null;

function user(value: { id: string; email?: string | null; email_confirmed_at?: string | null }): AuthUser {
  if (!value.email) throw new Error('Auth user has no email');
  return { id: value.id, email: value.email, emailVerified: Boolean(value.email_confirmed_at) };
}

function session(value: { id: string; email?: string | null; email_confirmed_at?: string | null }, expiresAt?: number): AuthSession {
  return { user: user(value), expiresAt: new Date((expiresAt ?? Math.floor(Date.now() / 1000) + 3600) * 1000).toISOString() };
}
