import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../design/tokens';
import { createCompany } from '../database/companies';
import { createDefaultPipeline } from '../database/pipeline';
import { asEntityId } from '../domain/types';
import { Field, PrimaryButton, Screen } from '../ui/primitives';

export function CompanySetupScreen({ ownerUserId, onComplete }: { ownerUserId: string; onComplete?: (companyId: string) => void }) {
  const [businessName, setBusinessName] = useState('');
  const [legalName, setLegalName] = useState('');
  const [gstin, setGstin] = useState('');
  const [stateCode, setStateCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    setError(null);
    try {
      const { openDatabase } = await import('../database/client');
      const db = await openDatabase();
      const companyId = asEntityId(`company-${Date.now()}`);
      await createCompany(db, {
        id: companyId,
        ownerUserId: asEntityId(ownerUserId),
        displayName: businessName,
        legalName: legalName || null,
        gstin: gstin || null,
        stateCode: stateCode || null,
        currency: 'INR',
      });
      await createDefaultPipeline(db, companyId);
      onComplete?.(companyId);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not create business');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Screen>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>RITTEN</Text>
        <Text style={styles.title}>Set up your business</Text>
        <Text style={styles.description}>Add GST details now. You can finish the rest after your first client.</Text>
        <Field label="Business name" onChangeText={setBusinessName} placeholder="e.g. Studio Nila" value={businessName} />
        <Field label="Legal name (optional)" onChangeText={setLegalName} placeholder="As shown on GST registration" value={legalName} />
        <Field label="GSTIN (optional)" autoCapitalize="characters" onChangeText={setGstin} placeholder="22AAAAA0000A1Z5" value={gstin} />
        <Field label="GST state code" keyboardType="number-pad" maxLength={2} onChangeText={setStateCode} placeholder="22" value={stateCode} />
        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
        <PrimaryButton disabled={saving || !businessName.trim()} onPress={() => void save()}>{saving ? 'Creating business…' : 'Create business'}</PrimaryButton>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: 'center' },
  eyebrow: { color: colors.mutedText, ...typography.label, letterSpacing: 2, marginBottom: spacing.sm },
  title: { color: colors.primaryText, ...typography.title, marginBottom: spacing.xs },
  description: { color: colors.secondaryText, ...typography.body, marginBottom: spacing.xl },
  error: { color: colors.danger, ...typography.metadata, marginBottom: spacing.md },
});
