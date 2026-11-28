import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import * as Linking from "expo-linking";
import { colors, radii, spacing, typography } from "../design/tokens";
import { Field, PrimaryButton, Screen } from "../ui/primitives";
import type { AuthAdapter, AuthSession } from "./contracts";
import { testAuthAdapter } from "./testAdapter";
import { validateEmail } from "./validation";

export function RecoveryScreen({ adapter = testAuthAdapter, onBack }: { adapter?: AuthAdapter; onBack?: () => void }) {
  const [email,setEmail]=useState("");
  const [message,setMessage]=useState<string|null>(null);
  const [error,setError]=useState<string|null>(null);
  const [loading,setLoading]=useState(false);
  const [cooldown,setCooldown]=useState(0);
  useEffect(()=>{if(!cooldown)return;const timer=setInterval(()=>setCooldown(value=>Math.max(0,value-1)),1000);return()=>clearInterval(timer);},[cooldown]);
  async function submit(){
    const validationError=validateEmail(email);
    if(validationError){setError(validationError);return;}
    if(cooldown)return;
    setLoading(true);setError(null);
    try{await adapter.requestPasswordReset(email.trim().toLowerCase());setMessage("If an account matches, we sent a reset link.");setCooldown(60);}
    catch{setError("Could not send reset link. Try again.");}
    finally{setLoading(false);}
  }
  return <Screen style={styles.screen}>
    <Pressable accessibilityRole="button" onPress={onBack} style={styles.back}><Text style={styles.backText}>‹</Text></Pressable>
    <View style={styles.content}>
      <View style={styles.iconWell}><Text style={styles.lock}>♙</Text></View>
      <Text style={styles.title}>Reset your password</Text>
      <Text style={styles.description}>Enter your email and we'll send you a reset link.</Text>
      <Field autoCapitalize="none" keyboardType="email-address" label="Email address" onChangeText={setEmail} placeholder="you@example.com" value={email}/>
      {error?<Text accessibilityRole="alert" style={styles.error}>{error}</Text>:null}
      {message?<Text style={styles.message}>{message}</Text>:null}
      <PrimaryButton disabled={loading||Boolean(cooldown)} onPress={submit}>{loading?"Sending…":cooldown? "Resend in "+cooldown+"s":"Send link"}</PrimaryButton>
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.backToLogin}><Text style={styles.backToLoginText}>Back to login</Text></Pressable>
    </View>
  </Screen>;
}

export function VerificationScreen({ adapter = testAuthAdapter, email, onBack, onVerified }: { adapter?: AuthAdapter; email: string; onBack?: () => void; onVerified?: (session: AuthSession) => void }) {
  const [message,setMessage]=useState<string|null>(null);
  const [loading,setLoading]=useState(false);
  const [cooldown,setCooldown]=useState(0);
  useEffect(()=>{if(!cooldown)return;const timer=setInterval(()=>setCooldown(value=>Math.max(0,value-1)),1000);return()=>clearInterval(timer);},[cooldown]);
  async function resend(){
    setLoading(true);setMessage(null);
    try{await adapter.resendVerification();setMessage("A new verification link has been requested.");setCooldown(60);}
    catch{setMessage("Could not resend the link. Try again.");}
    finally{setLoading(false);}
  }
  async function check(){
    setLoading(true);setMessage(null);
    try{
      const user=await adapter.verifyIdentity();
      if(!user.emailVerified){setMessage("Your email is not verified yet. Open the link in your inbox.");return;}
      const session=await adapter.refreshSession();
      if(!session){setMessage("Verification was detected, but no active session was returned. Log in to continue.");return;}
      onVerified?.(session);
    }catch{setMessage("Verification is not complete yet. Open the email link, then try again.");}
    finally{setLoading(false);}
  }
  return <Screen style={styles.screen}>
    <Pressable accessibilityRole="button" onPress={onBack} style={styles.back}><Text style={styles.backText}>‹</Text></Pressable>
    <View style={styles.content}>
      <View style={styles.iconWell}><Text style={styles.envelope}>✉</Text></View>
      <Text style={styles.title}>Verify your email</Text>
      <Text style={styles.description}>We've sent a verification link to</Text>
      <Text style={styles.email}>{email}</Text>
      {message?<Text accessibilityRole="alert" style={styles.message}>{message}</Text>:null}
      <PrimaryButton disabled={loading} onPress={()=>void Linking.openURL("mailto:")}>Open Email App</PrimaryButton>
      <Pressable accessibilityRole="button" disabled={loading||Boolean(cooldown)} onPress={resend} style={styles.resend}><Text style={styles.resendText}>{cooldown?"Resend link in "+cooldown+"s":"Resend link"}</Text></Pressable>
      <Pressable accessibilityRole="button" disabled={loading} onPress={check} style={styles.check}><Text style={styles.checkText}>{loading?"Checking…":"I've verified my email"}</Text></Pressable>
    </View>
  </Screen>;
}

const styles=StyleSheet.create({
 screen:{paddingHorizontal:20,paddingTop:10,paddingBottom:20},
 back:{height:42,justifyContent:"center"},backText:{color:colors.primaryText,fontSize:28},
 content:{flex:1,justifyContent:"center",gap:spacing.sm},
 iconWell:{alignItems:"center",alignSelf:"center",backgroundColor:colors.elevated,borderRadius:22,height:76,justifyContent:"center",marginBottom:12,width:76},
 lock:{color:colors.primaryText,fontSize:30},envelope:{color:colors.primaryText,fontSize:33},
 title:{color:colors.primaryText,...typography.section,fontSize:21,textAlign:"center"},
 description:{color:colors.secondaryText,...typography.body,fontSize:13,marginTop:3,textAlign:"center"},
 email:{color:colors.secondaryText,...typography.body,fontSize:13,marginBottom:18,textAlign:"center"},
 message:{color:colors.secondaryText,...typography.metadata,textAlign:"center"},
 error:{color:colors.danger,...typography.metadata},
 backToLogin:{alignItems:"center",padding:12},backToLoginText:{color:colors.secondaryText,...typography.metadata},
 resend:{alignItems:"center",padding:10},resendText:{color:colors.secondaryText,...typography.metadata},
 check:{alignItems:"center",padding:8},checkText:{color:colors.primaryText,...typography.metadata},
});