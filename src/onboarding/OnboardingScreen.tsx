import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing, typography } from "../design/tokens";
import { Field, PrimaryButton, Screen } from "../ui/primitives";
import { testUsernameAvailability, type UsernameAvailability } from "./availability";
import { validateCurrency, validateDisplayName, validateUsername } from "./validation";

const steps = ["profile", "username", "currency", "privacy", "account", "complete"] as const;
type Profile = { displayName: string; username: string; currency: string; privacyAcknowledged: boolean; accountName: string };

export function OnboardingScreen({ onComplete, availability = testUsernameAvailability, initialProfile }: { onComplete?: (profile: Profile) => void; availability?: UsernameAvailability; initialProfile?: Partial<Profile> }) {
  const [profile, setProfile] = useState<Profile>({ displayName: "", username: "", currency: "INR", privacyAcknowledged: false, accountName: "", ...initialProfile });
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const current = steps[step];

  async function continueStep() {
    let validation: string | null = null;
    if (current === "profile") validation = validateDisplayName(profile.displayName);
    if (current === "username") validation = validateUsername(profile.username);
    if (current === "currency") validation = validateCurrency(profile.currency);
    if (validation) { setError(validation); return; }
    if (current === "username" && !(await availability.check(profile.username.trim()))) { setError("Username is not available"); return; }
    if (current === "privacy" && !profile.privacyAcknowledged) { setError("Please acknowledge Scout privacy defaults"); return; }
    setError(null);
    if (current === "complete") { onComplete?.({ ...profile, currency: profile.currency.toUpperCase() }); return; }
    setStep(step + 1);
  }

  return (
    <Screen style={styles.screen}>
      <View style={styles.top}>
        <Pressable accessibilityRole="button" onPress={() => setStep(Math.max(0, step - 1))} style={styles.back}>
          <Text style={styles.backText}>{"‹"}</Text>
        </Pressable>
        <View style={styles.progressTrack}>
          {steps.map((item, index) => (
            <View key={item} style={[styles.progressDot, index <= step ? styles.progressActive : null]} />
          ))}
        </View>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{current === "complete" ? "You're ready." : current === "account" ? "Add an account." : "Welcome to Scout."}</Text>
        <Text style={styles.description}>
          {current === "privacy" ? "Your finance data stays private unless you choose to share it." : current === "account" ? "Optional. You can add this later." : current === "complete" ? "Your profile is ready. You can change these choices later." : "Let's set up your profile."}
        </Text>
        {current === "profile" ? (
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}><Text style={styles.camera}>◎</Text></View>
            <Pressable style={styles.changePhoto}><Text style={styles.changePhotoText}>Change photo</Text></Pressable>
          </View>
        ) : null}
        {current === "profile" ? <Field autoCapitalize="words" label="Name" onChangeText={(value) => setProfile({ ...profile, displayName: value })} placeholder="Your name" value={profile.displayName} /> : null}
        {current === "username" ? <Field autoCapitalize="none" label="Username" onChangeText={(value) => setProfile({ ...profile, username: value })} placeholder="@username" value={profile.username} /> : null}
        {current === "currency" ? <Field autoCapitalize="characters" label="Currency" onChangeText={(value) => setProfile({ ...profile, currency: value })} value={profile.currency} /> : null}
        {current === "account" ? <Field label="Account name" onChangeText={(value) => setProfile({ ...profile, accountName: value })} placeholder="e.g. Main account" value={profile.accountName} /> : null}
        {current === "privacy" ? <Text style={styles.privacy}>Scout never shares transactions, balances, or detected records without a separate action from you.</Text> : null}
        {current === "complete" ? <Text style={styles.summary}>{profile.displayName} · @{profile.username} · {profile.currency.toUpperCase()}{profile.accountName ? " · " + profile.accountName : ""}</Text> : null}
        {current === "privacy" ? (
          <Pressable onPress={() => setProfile({ ...profile, privacyAcknowledged: true })} style={styles.privacyAction}>
            <Text style={styles.privacyActionText}>{profile.privacyAcknowledged ? "✓  Privacy acknowledged" : "Keep my data private"}</Text>
          </Pressable>
        ) : null}
        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
        <PrimaryButton onPress={continueStep}>{current === "account" ? "Skip for now" : "Continue"}</PrimaryButton>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 20 },
  top: { alignItems: "center", flexDirection: "row", gap: 18, minHeight: 42 },
  back: { justifyContent: "center", width: 28 },
  backText: { color: colors.primaryText, fontSize: 28, lineHeight: 32 },
  progressTrack: { alignItems: "center", flex: 1, flexDirection: "row", gap: 5, justifyContent: "center" },
  progressDot: { backgroundColor: colors.border, borderRadius: radii.pill, height: 3, flex: 1 },
  progressActive: { backgroundColor: colors.primaryText },
  content: { flex: 1, justifyContent: "center", gap: spacing.sm },
  title: { color: colors.primaryText, fontSize: 23, lineHeight: 29, fontWeight: "600", textAlign: "center" },
  description: { color: colors.secondaryText, ...typography.body, fontSize: 13, marginBottom: spacing.md, textAlign: "center" },
  avatarWrap: { alignItems: "center", marginBottom: spacing.md },
  avatar: { alignItems: "center", backgroundColor: colors.elevated, borderColor: colors.border, borderRadius: 52, borderWidth: 5, height: 104, justifyContent: "center", width: 104 },
  camera: { color: colors.secondaryText, fontSize: 28 },
  changePhoto: { borderColor: colors.border, borderRadius: radii.pill, borderWidth: 1, marginTop: 10, paddingHorizontal: 15, paddingVertical: 7 },
  changePhotoText: { color: colors.primaryText, fontSize: 11 },
  privacy: { color: colors.secondaryText, ...typography.body, marginBottom: spacing.md, textAlign: "center" },
  privacyAction: { alignItems: "center", borderColor: colors.border, borderRadius: radii.md, borderWidth: 1, padding: 12 },
  privacyActionText: { color: colors.primaryText, ...typography.body, fontSize: 13 },
  summary: { color: colors.primaryText, ...typography.body, marginBottom: spacing.md, textAlign: "center" },
  error: { color: colors.danger, ...typography.metadata },
});
