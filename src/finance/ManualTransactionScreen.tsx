import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppIcon } from '../ui/Icon';
import { colors, spacing, typography } from '../design/tokens';
import { parseDisplayAmount } from '../domain/money';
import type { TransactionType } from '../domain/types';
import { Field, PrimaryButton, Screen } from '../ui/primitives';

export function ManualTransactionScreen({ type = 'expense', onBack, onSubmit }: { type?: TransactionType; onBack?: () => void; onSubmit?: (input: { type: TransactionType; amountMinor: number; currency: string; description: string }) => void }) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);

  function submit() {
    try {
      const amountMinor = parseDisplayAmount(amount);
      onSubmit?.({ type, amountMinor, currency: 'INR', description: description.trim() });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Enter a valid amount');
    }
  }

  return (
    <Screen>
      <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={onBack} style={styles.back}><AppIcon name="chevron-left" size={22} color={colors.primaryText} /></Pressable>
      <View style={styles.content}>
        <Text style={styles.title}>Add {type}</Text>
        <Field label="Amount (INR)" keyboardType="decimal-pad" placeholder="0.00" onChangeText={setAmount} value={amount} />
        <Field label="Description" onChangeText={setDescription} value={description} />
        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
        <PrimaryButton onPress={submit}>Save {type}</PrimaryButton>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { minHeight: 44, justifyContent: 'center' },
  content: { flex: 1, justifyContent: 'center', gap: spacing.sm },
  title: { color: colors.primaryText, ...typography.title },
  error: { color: colors.danger, ...typography.metadata },
});
