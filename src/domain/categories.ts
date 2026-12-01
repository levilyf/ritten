import type { TransactionInput } from './transactions';

export type CategoryKind = 'expense' | 'income';
export type CategoryPeriodRange = { start: Date; end: Date };

/** Calendar month in the device's local timezone. */
export function getCurrentMonthPeriod(now = new Date()): CategoryPeriodRange {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  start.setDate(1);

  const end = new Date(start);
  end.setMonth(end.getMonth() + 1);
  return { start, end };
}

/** Confirmed category activity, newest first. Transfers never belong to category totals. */
export function categoryTransactions(
  transactions: readonly TransactionInput[],
  categoryId: string,
): TransactionInput[] {
  return transactions
    .filter(
      (transaction) =>
        transaction.status === 'confirmed' &&
        transaction.categoryId === categoryId &&
        transaction.type !== 'transfer',
    )
    .sort((left, right) => {
      const rightTime = new Date(right.occurredAt).getTime();
      const leftTime = new Date(left.occurredAt).getTime();
      return (Number.isFinite(rightTime) ? rightTime : -Infinity) -
        (Number.isFinite(leftTime) ? leftTime : -Infinity);
    });
}

/** Sum confirmed category activity for one currency, kind, and optional period. */
export function categoryTotal(
  transactions: readonly TransactionInput[],
  categoryId: string,
  currency: string,
  kind: CategoryKind = 'expense',
  period?: CategoryPeriodRange,
): number {
  const startTime = period ? period.start.getTime() : 0;
  const endTime = period ? period.end.getTime() : Number.POSITIVE_INFINITY;

  return transactions.reduce((total, transaction) => {
    if (
      transaction.status !== 'confirmed' ||
      transaction.type !== kind ||
      transaction.money.currency !== currency ||
      transaction.categoryId !== categoryId
    ) return total;

    if (period) {
      const occurredAt = new Date(transaction.occurredAt).getTime();
      if (!Number.isFinite(occurredAt) || occurredAt < startTime || occurredAt >= endTime) return total;
    }

    const next = total + transaction.money.amountMinor;
    if (!Number.isSafeInteger(next)) throw new Error('Category total exceeds safe integer range');
    return next;
  }, 0);
}
