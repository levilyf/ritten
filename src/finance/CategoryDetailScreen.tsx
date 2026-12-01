import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../design/tokens';
import { formatMoney } from '../domain/money';
import type { TransactionInput } from '../domain/transactions';
import { categoryTotal } from '../domain/categories';
import { openDatabase } from '../database/client';
import { listTransactions } from '../database/transactions';
import { listCategories, type Category } from '../database/categories';
import { CenteredState, Screen } from '../ui/primitives';
import { AppIcon } from '../ui/Icon';

export function CategoryDetailScreen({ ownerUserId, categoryId, onBack }: { ownerUserId: string; categoryId: string; onBack?: () => void }) {
  const [transactions, setTransactions] = useState<TransactionInput[] | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  useEffect(() => { void openDatabase().then(async (db) => Promise.all([listTransactions(db, ownerUserId), listCategories(db, ownerUserId as never)])).then(([items, nextCategories]) => { setTransactions(items); setCategories(nextCategories); }); }, [ownerUserId]);
  if (!transactions) return <Screen><CenteredState loading title="Loading category" /></Screen>;
  const total = categoryTotal(transactions, categoryId, 'INR');
  const items = transactions.filter((t) => t.categoryId === categoryId && t.status === 'confirmed');
  return <Screen><Text accessibilityRole="button" onPress={onBack} style={styles.back}><AppIcon name="chevron-left" size={17} color={colors.secondaryText} /> Back</Text><Text style={styles.title}>{categories.find((category) => category.id === categoryId)?.name ?? 'Category'}</Text><Text style={styles.amount}>{formatMoney({ amountMinor: total as never, currency: 'INR' })}</Text>{items.map((item) => <View key={item.id} style={styles.row}><Text style={styles.name}>{new Date(item.occurredAt).toLocaleDateString()}</Text><Text style={styles.meta}>{formatMoney(item.money)}</Text></View>)}</Screen>;
}
const styles = StyleSheet.create({ back: { color: colors.secondaryText, ...typography.body, minHeight: 48 }, title: { color: colors.primaryText, ...typography.title, marginBottom: spacing.md, textTransform: 'capitalize' }, amount: { color: colors.primaryText, ...typography.amount, marginBottom: spacing.lg }, row: { borderBottomColor: colors.border, borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.md }, name: { color: colors.primaryText, ...typography.body }, meta: { color: colors.secondaryText, ...typography.body } });
