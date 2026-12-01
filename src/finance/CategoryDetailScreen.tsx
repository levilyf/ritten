import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../design/tokens';
import { formatMoney, money } from '../domain/money';
import {
  categoryTotal,
  categoryTransactions,
  getCurrentMonthPeriod,
  type CategoryKind,
} from '../domain/categories';
import type { TransactionInput } from '../domain/transactions';
import { openDatabase } from '../database/client';
import { listTransactions } from '../database/transactions';
import { listCategories, type Category } from '../database/categories';
import { CenteredState, Screen } from '../ui/primitives';
import { AppIcon } from '../ui/Icon';

type LoadState =
  | { status: 'loading' }
  | { status: 'ready'; transactions: TransactionInput[]; categories: Category[] }
  | { status: 'error' };

function signedMoney(amountMinor: number, currency: string, kind: CategoryKind): string {
  const sign = kind === 'expense' ? '−' : '+';
  return `${sign}${formatMoney(money(amountMinor, currency))}`;
}

export function CategoryDetailScreen({
  ownerUserId,
  categoryId,
  onBack,
}: {
  ownerUserId: string;
  categoryId: string;
  onBack?: () => void;
}) {
  const [state, setState] = useState<LoadState>({ status: 'loading' });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setState({ status: 'loading' });
    void openDatabase()
      .then(async (db) =>
        Promise.all([
          listTransactions(db, ownerUserId),
          listCategories(db, ownerUserId as never),
        ]),
      )
      .then(([transactions, categories]) => {
        if (active) setState({ status: 'ready', transactions, categories });
      })
      .catch(() => {
        if (active) setState({ status: 'error' });
      });
    return () => {
      active = false;
    };
  }, [ownerUserId, reloadKey]);

  const category =
    state.status === 'ready'
      ? state.categories.find((item) => item.id === categoryId)
      : undefined;
  const items =
    state.status === 'ready' ? categoryTransactions(state.transactions, categoryId) : [];
  const currencies = [...new Set(items.map((item) => item.money.currency))];
  const month = getCurrentMonthPeriod();

  return (
    <Screen>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        onPress={onBack}
        style={styles.back}
      >
        <AppIcon name="chevron-left" size={17} color={colors.secondaryText} />
        <Text style={styles.backText}>Back</Text>
      </Pressable>

      {state.status === 'loading' ? (
        <CenteredState loading title="Loading category" />
      ) : state.status === 'error' ? (
        <CenteredState
          title="Could not load category"
          description="Your local data was not changed. Try again."
          action={
            <Pressable
              accessibilityRole="button"
              onPress={() => setReloadKey((value) => value + 1)}
              style={styles.retry}
            >
              <Text style={styles.retryText}>Try again</Text>
            </Pressable>
          }
        />
      ) : !category ? (
        <CenteredState
          title="Category not found"
          description="This category may have been archived."
        />
      ) : items.length === 0 ? (
        <CenteredState
          title="No confirmed activity"
          description="Pending and ignored transactions stay in review."
        />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <Text style={styles.title}>{category.name}</Text>

          <View style={styles.summaries}>
            {currencies.map((currency) => {
              const monthlyTotal = categoryTotal(
                state.transactions,
                categoryId,
                currency,
                category.kind,
                month,
              );
              const allTimeTotal = categoryTotal(
                state.transactions,
                categoryId,
                currency,
                category.kind,
              );

              return (
                <View key={currency} style={styles.summaryCard}>
                  <Text style={styles.summaryLabel}>{currency} · This month</Text>
                  <Text style={styles.summaryAmount}>
                    {signedMoney(monthlyTotal, currency, category.kind)}
                  </Text>
                  <Text style={styles.summaryMeta}>
                    All time {signedMoney(allTimeTotal, currency, category.kind)}
                  </Text>
                </View>
              );
            })}
          </View>

          <Text style={styles.section}>Transactions</Text>
          <View style={styles.list}>
            {items.map((transaction) => {
              const date = new Date(transaction.occurredAt).toLocaleString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
                hour: 'numeric',
                minute: '2-digit',
              });
              const sign = transaction.type === 'expense' ? '−' : '+';

              return (
                <View key={transaction.id} style={styles.row}>
                  <View style={styles.rowCopy}>
                    <Text style={styles.rowType}>{transaction.type}</Text>
                    <Text style={styles.rowDate}>{date}</Text>
                  </View>
                  <Text
                    accessibilityLabel={`${transaction.type}, ${date}, ${formatMoney(transaction.money)}`}
                    style={[
                      styles.rowAmount,
                      transaction.type === 'income' && styles.income,
                    ]}
                  >
                    {sign}
                    {formatMoney(transaction.money)}
                  </Text>
                </View>
              );
            })}
          </View>
        </ScrollView>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 48,
  },
  backText: { color: colors.secondaryText, ...typography.body, marginLeft: spacing.xxs },
  content: { paddingBottom: spacing.xl },
  title: {
    color: colors.primaryText,
    ...typography.title,
    marginBottom: spacing.lg,
    textTransform: 'capitalize',
  },
  summaries: { gap: spacing.sm, marginBottom: spacing.xl },
  summaryCard: {
    backgroundColor: colors.elevated,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.md,
  },
  summaryLabel: { color: colors.secondaryText, ...typography.label },
  summaryAmount: {
    color: colors.primaryText,
    fontSize: 28,
    fontWeight: '600',
    lineHeight: 34,
    marginTop: spacing.xs,
  },
  summaryMeta: { color: colors.mutedText, ...typography.metadata, marginTop: spacing.xs },
  section: {
    color: colors.primaryText,
    ...typography.section,
    fontSize: 17,
    marginBottom: spacing.sm,
  },
  list: { borderTopColor: colors.border, borderTopWidth: StyleSheet.hairlineWidth },
  row: {
    alignItems: 'center',
    borderBottomColor: colors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    minHeight: 64,
    paddingVertical: spacing.sm,
  },
  rowCopy: { flex: 1 },
  rowType: {
    color: colors.primaryText,
    ...typography.body,
    fontSize: 14,
    textTransform: 'capitalize',
  },
  rowDate: { color: colors.mutedText, ...typography.metadata, marginTop: spacing.xxs },
  rowAmount: { color: colors.primaryText, ...typography.body, fontSize: 14 },
  income: { color: colors.positive },
  retry: {
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    marginTop: spacing.sm,
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  retryText: { color: colors.primaryText, ...typography.button },
});
