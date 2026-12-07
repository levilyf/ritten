import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../design/tokens';
import { Field, PrimaryButton, Screen } from '../ui/primitives';
import type { AuthAdapter, AuthSession } from './contracts';
import { testAuthAdapter } from './testAdapter';
import { normalizeEmail, validateEmail, validatePassword } from './validation';

type Mode = 'login' | 'signup';

export function AuthScreen({ mode = 'login', adapter = testAuthAdapter, onSuccess, onForgotPassword, onSwitchMode, onVerificationRequired }: { mode?: Mode; adapter?: AuthAdapter; onSuccess?: (session: AuthSession) => void; onForgotPassword?: () => void; onSwitchMode?: () => void; onVerificationRequired?: (email: string) => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const isLogin = mode === 'login';
  async function submit() {
    if (!isLogin && !name.trim()) return setError('Enter your name');
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    if (emailError || passwordError) return setError(emailError ?? passwordError);
    setLoading(true); setError(null);
    try {
      if (isLogin) {
        onSuccess?.(await adapter.signIn({ email: normalizeEmail(email), password }));
      } else {
        await adapter.signUp({ email: normalizeEmail(email), password, name: name.trim() });
        onVerificationRequired?.(normalizeEmail(email));
      }
    } catch { setError('Authentication failed. Try again.'); }
    finally { setLoading(false); }
  }
  async function google() {
    setLoading(true); setError(null);
    try { onSuccess?.(await adapter.signInWithGoogle()); }
    catch { setError('Google sign-in failed. Try again.'); }
    finally { setLoading(false); }
  }
  return <Screen style={styles.screen}>
    <View style={styles.brand}><Text style={styles.wordmark}>ritten.</Text><Text style={styles.tagline}>CLIENT WORK, COLLECTED.</Text></View>
    <View style={styles.form}>
      <Text style={styles.title}>{isLogin ? 'Welcome back.' : 'Create account.'}</Text>
      <Text style={styles.description}>{isLogin ? 'Log in to your Ritten business.' : 'Run client work and get paid in one place.'}</Text>
      {!isLogin ? <Field autoCapitalize="words" autoComplete="name" label="Name" onChangeText={setName} placeholder="Your name" value={name} /> : null}
      <Field autoCapitalize="none" autoComplete="email" keyboardType="email-address" label="Email address" onChangeText={setEmail} placeholder="you@example.com" value={email} />
      <Field autoComplete={isLogin ? 'password' : 'new-password'} label="Password" onChangeText={setPassword} placeholder={isLogin ? 'Enter your password' : 'Create a password'} secureTextEntry value={password} />
      {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
      <PrimaryButton disabled={loading} onPress={submit}>{loading ? 'Please wait…' : isLogin ? 'Log in' : 'Sign up'}</PrimaryButton>
      <View style={styles.separator}><View style={styles.rule} /><Text style={styles.or}>or</Text><View style={styles.rule} /></View>
      <Pressable accessibilityRole="button" disabled={loading} onPress={google} style={({ pressed }) => [styles.googleButton, pressed && styles.pressed, loading && styles.disabled]}>
        <Text style={styles.googleMark}>G</Text><Text style={styles.googleText}>Continue with Google</Text>
      </Pressable>
      {isLogin ? <Text accessibilityRole="button" onPress={onForgotPassword} style={styles.forgot}>Forgot password?</Text> : null}
    </View>
    <View style={styles.footer}><View style={styles.footerRule} /><Text accessibilityRole="button" onPress={onSwitchMode} style={styles.footerLink}>{isLogin ? 'New to Ritten? Create account' : 'Already have an account? Log in'}</Text></View>
  </Screen>;
}
const styles = StyleSheet.create({
  screen:{paddingHorizontal:20,paddingTop:24,paddingBottom:14},
  brand:{alignItems:'center',paddingTop:spacing.xl},
  wordmark:{color:colors.primaryText,fontSize:27,lineHeight:32,fontWeight:'700',letterSpacing:-1.1},
  tagline:{color:colors.mutedText,fontSize:9,letterSpacing:0.7,marginTop:5},
  form:{flex:1,justifyContent:'center',gap:4},
  title:{color:colors.primaryText,fontSize:24,lineHeight:30,fontWeight:'600',marginBottom:2},
  description:{color:colors.secondaryText,fontSize:14,lineHeight:20,marginBottom:18},
  error:{color:colors.danger,...typography.metadata,marginBottom:spacing.xs},
  separator:{alignItems:'center',flexDirection:'row',gap:12,marginVertical:7},
  rule:{backgroundColor:colors.border,flex:1,height:1},
  or:{color:colors.mutedText,...typography.metadata},
  googleButton:{alignItems:'center',backgroundColor:colors.background,borderColor:colors.border,borderRadius:radii.md,borderWidth:1,flexDirection:'row',justifyContent:'center',minHeight:48,paddingHorizontal:14},
  googleMark:{color:'#4285F4',fontSize:18,fontWeight:'700',marginRight:10},
  googleText:{color:colors.primaryText,...typography.body,fontSize:14,fontWeight:'500'},
  forgot:{color:colors.secondaryText,...typography.metadata,paddingVertical:12,textAlign:'center'},
  footer:{alignItems:'center',paddingBottom:3},
  footerRule:{backgroundColor:colors.border,height:1,marginBottom:13,width:74},
  footerLink:{color:colors.secondaryText,fontSize:11,lineHeight:16},
  pressed:{opacity:0.72},disabled:{opacity:0.4},
});