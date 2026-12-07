import { StatusBar } from 'expo-status-bar';
import * as Linking from 'expo-linking';
import { Alert } from 'react-native';
import { useEffect, useState } from 'react';
import { AuthScreen } from './src/auth/AuthScreen';
import { supabaseAuthAdapter } from './src/auth/supabase';
import { RecoveryScreen, VerificationScreen } from './src/auth/RecoveryScreen';
import { CompanySetupScreen } from './src/business/CompanySetupScreen';
import { ContactsScreen } from './src/business/ContactsScreen';
import { HomeScreen } from './src/business/HomeScreen';
import { JobsScreen } from './src/business/JobsScreen';
import { CalendarScreen } from './src/business/CalendarScreen';
import { MoreScreen } from './src/business/MoreScreen';
import { AccountSettingsScreen } from './src/profile/AccountSettingsScreen';
import { SupportScreen } from './src/profile/SupportScreen';
import { guardRoute } from './src/auth/routeGuard';
import { createSessionManager } from './src/auth/sessionManager';
import { secureSessionStore } from './src/auth/secureSession';
import type { AuthSession } from './src/auth/contracts';
import { NavigationShell } from './src/navigation/NavigationShell';
import type { Tab } from './src/navigation/routes';
import { LaunchLoading } from './src/ui/loading';
import { CenteredState, Screen } from './src/ui/primitives';

export default function App() {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [companyId, setCompanyId] = useState<string | null>(null);
  const [accountSettings, setAccountSettings] = useState(false);
  const [support, setSupport] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [recovery, setRecovery] = useState(false);
  const [verification, setVerification] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [manager] = useState(() => createSessionManager(secureSessionStore, setSession));

  useEffect(() => {
    void manager.hydrate().finally(() => setLoading(false));
  }, [manager]);

  useEffect(() => {
    const authAdapter = supabaseAuthAdapter;
    if (!authAdapter || loading) return;
    let active = true;
    const handleCallback = async (url: string | null) => {
      if (!url || !url.includes('auth/callback')) return;
      try {
        const nextSession = await authAdapter.completeEmailLink(url);
        if (!active) return;
        setVerification(false);
        setRecovery(false);
        setCompanyId(null);
        await manager.set(nextSession);
      } catch (cause) {
        if (active) Alert.alert('Email verification failed', cause instanceof Error ? cause.message : 'Open the newest confirmation email and try again.');
      }
    };
    void Linking.getInitialURL().then(handleCallback);
    const subscription = Linking.addEventListener('url', ({ url }) => { void handleCallback(url); });
    return () => { active = true; subscription.remove(); };
  }, [manager, loading]);

  const route = guardRoute(session, loading);

  return (
    <>
      {route.screen === 'loading' ? <LaunchLoading /> : route.screen !== 'protected' ? !supabaseAuthAdapter ? <Screen><CenteredState title="Authentication isn't configured" description="Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY to your local .env file, then restart Expo." /></Screen> : verification ? <VerificationScreen adapter={supabaseAuthAdapter} email={verificationEmail} onBack={() => setVerification(false)} /> : recovery ? <RecoveryScreen adapter={supabaseAuthAdapter ?? undefined} onBack={() => setRecovery(false)} /> : <AuthScreen adapter={supabaseAuthAdapter ?? undefined} mode={authMode} onForgotPassword={() => setRecovery(true)} onSwitchMode={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')} onVerificationRequired={(email) => { setVerificationEmail(email); setVerification(true); }} onSuccess={(nextSession) => { setCompanyId(null); void manager.set(nextSession); }} /> : !companyId ? <CompanySetupScreen ownerUserId={route.session.user.id} onComplete={setCompanyId} /> : accountSettings ? <AccountSettingsScreen onBack={() => setAccountSettings(false)} onSignOut={() => { setCompanyId(null); void manager.clear(); }} /> : support ? <SupportScreen onBack={() => setSupport(false)} /> : <NavigationShell
          activeTab={activeTab}
          onTabChange={setActiveTab}
          homeContent={<HomeScreen companyId={companyId} ownerUserId={route.session.user.id} onOpenClients={() => setActiveTab('clients')} onOpenJobs={() => setActiveTab('jobs')} />}
          clientsContent={<ContactsScreen companyId={companyId} />}
          jobsContent={<JobsScreen companyId={companyId} />}
          calendarContent={<CalendarScreen />}
          moreContent={<MoreScreen onOpenAccount={() => setAccountSettings(true)} onOpenSupport={() => setSupport(true)} />}
        />}
      <StatusBar style="light" />
    </>
  );
}
