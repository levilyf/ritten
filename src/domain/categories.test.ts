import { describe, expect, it } from 'vitest';
import { money } from './money';
import { categoryTotal, categoryTransactions, getCurrentMonthPeriod } from './categories';
import type { TransactionInput } from './transactions';

const transaction = (overrides: Partial<TransactionInput> = {}): TransactionInput => ({
  id: '1',
  ownerUserId: 'u',
  accountId: 'a',
  categoryId: 'food',
  type: 'expense',
  status: 'confirmed',
  money: money(500, 'INR'),
  occurredAt: '2026-11-10T12:00:00.000Z',
  ...overrides,
});

describe('category totals', () => {
  it('sums confirmed expense records in category scope', () => {
    expect(categoryTotal([transaction()], 'food', 'INR')).toBe(500);
  });

  it('excludes pending, ignored, transfer, and other-currency records', () => {
    const records = [
      transaction(),
      transaction({ id: '2', status: 'pending' }),
      transaction({ id: '3', status: 'ignored' }),
      transaction({ id: '4', type: 'transfer' }),
      transaction({ id: '5', money: money(700, 'USD') }),
      transaction({ id: '6', categoryId: 'travel' }),
    ];

    expect(categoryTotal(records, 'food', 'INR')).toBe(500);
  });

  it('returns confirmed category transactions newest first', () => {
    const records = [
      transaction({ id: 'old', occurredAt: '2026-11-01T12:00:00.000Z' }),
      transaction({ id: 'new', occurredAt: '2026-11-20T12:00:00.000Z' }),
      transaction({ id: 'pending', status: 'pending' }),
    ];

    expect(categoryTransactions(records, 'food').map((record) => record.id)).toEqual(['new', 'old']);
  });

  it('supports income category totals', () => {
    expect(categoryTotal([transaction({ type: 'income' })], 'food', 'INR', 'income')).toBe(500);
  });

  it('limits category totals to the selected period', () => {
    const total = categoryTotal(
      [
        transaction({ id: 'inside', occurredAt: new Date(2026, 10, 10, 12).toISOString() }),
        transaction({ id: 'before', occurredAt: new Date(2026, 9, 31, 12).toISOString() }),
      ],
      'food',
      'INR',
      'expense',
      { start: new Date(2026, 10, 1), end: new Date(2026, 11, 1) },
    );

    expect(total).toBe(500);
  });

  it('rejects category totals outside safe integer range', () => {
    const records = [
      transaction({ id: '1', money: money(Number.MAX_SAFE_INTEGER, 'INR') }),
      transaction({ id: '2', money: money(1, 'INR') }),
    ];

    expect(() => categoryTotal(records, 'food', 'INR')).toThrow('safe integer range');
  });

  it('uses local calendar boundaries for the current month', () => {
    expect(getCurrentMonthPeriod(new Date(2026, 10, 15, 12))).toEqual({
      start: new Date(2026, 10, 1),
      end: new Date(2026, 11, 1),
    });
  });
});
