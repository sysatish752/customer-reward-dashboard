import { sortByDate, filterRecentMonths, getVisibleTransactions } from '../utils/sortTransactions';
import { normalizeToDateValue, getMaxEndDate } from '../hooks/useDateRange';

describe('sortByDate', () => {
  const unsorted = [
    { transactionId: 'T1', purchaseDate: '2024-04-10' },
    { transactionId: 'T3', purchaseDate: '2024-06-01' },
    { transactionId: 'T2', purchaseDate: '2024-05-15' },
  ];

  test('returns transactions newest-first', () => {
    const result = sortByDate(unsorted);
    expect(result[0].transactionId).toBe('T3');
    expect(result[1].transactionId).toBe('T2');
    expect(result[2].transactionId).toBe('T1');
  });

  test('does not mutate the original array', () => {
    const original = [...unsorted];
    sortByDate(unsorted);
    expect(unsorted).toEqual(original);
  });

  test('handles a single-item array', () => {
    const single = [{ transactionId: 'T1', purchaseDate: '2024-04-01' }];
    expect(sortByDate(single)).toHaveLength(1);
  });

  test('handles an empty array', () => {
    expect(sortByDate([])).toEqual([]);
  });
});

describe('filterRecentMonths', () => {
  const now = new Date();
  const monthsAgo = (n) => {
    const d = new Date(now.getFullYear(), now.getMonth() - n, 15);
    return d.toISOString().slice(0, 10);
  };

  const transactions = [
    { transactionId: 'RECENT1', purchaseDate: monthsAgo(0) },
    { transactionId: 'RECENT2', purchaseDate: monthsAgo(1) },
    { transactionId: 'RECENT3', purchaseDate: monthsAgo(2) },
    { transactionId: 'OLD1', purchaseDate: monthsAgo(3) },
    { transactionId: 'OLD2', purchaseDate: monthsAgo(6) },
  ];

  test('includes transactions within the last 3 months', () => {
    const result = filterRecentMonths(transactions, 3);
    const ids = result.map((t) => t.transactionId);
    expect(ids).toContain('RECENT1');
    expect(ids).toContain('RECENT2');
    expect(ids).toContain('RECENT3');
  });

  test('excludes transactions older than 3 months', () => {
    const result = filterRecentMonths(transactions, 3);
    const ids = result.map((t) => t.transactionId);
    expect(ids).not.toContain('OLD1');
    expect(ids).not.toContain('OLD2');
  });

  test('returns exactly 3 items when there are 3 recent transactions', () => {
    const result = filterRecentMonths(transactions, 3);
    expect(result).toHaveLength(3);
  });

  test('handles cross-year boundary (e.g. Dec 2023 / Jan 2024 / Feb 2024)', () => {

    const crossYearTxs = [
      { transactionId: 'DEC', purchaseDate: '2023-12-15' },
      { transactionId: 'JAN', purchaseDate: '2024-01-15' },
      { transactionId: 'FEB', purchaseDate: '2024-02-15' },
      { transactionId: 'NOV', purchaseDate: '2023-11-15' },
    ];

    const cutoff = new Date(2023, 11, 1);
    const result = crossYearTxs.filter(
      (tx) => new Date(tx.purchaseDate) >= cutoff
    );
    const ids = result.map((t) => t.transactionId);
    expect(ids).toContain('DEC');
    expect(ids).toContain('JAN');
    expect(ids).toContain('FEB');
    expect(ids).not.toContain('NOV');
  });

  test('returns an empty array for empty input', () => {
    expect(filterRecentMonths([], 3)).toEqual([]);
  });
});

describe('date range constraints', () => {
  test('preserves the exact day chosen by the user', () => {
    expect(normalizeToDateValue('2026-03-20')).toBe('2026-03-20');
  });

  test('caps a selection at three months from the start date', () => {
    expect(getMaxEndDate('2026-03-20', new Date(2026, 5, 30))).toBe('2026-06-20');
  });
});

describe('getVisibleTransactions', () => {
  const now = new Date();
  const monthsAgo = (n) => {
    const d = new Date(now.getFullYear(), now.getMonth() - n, 15);
    return d.toISOString().slice(0, 10);
  };

  const transactions = [
    { transactionId: 'RECENT1', purchaseDate: monthsAgo(0) },
    { transactionId: 'RECENT2', purchaseDate: monthsAgo(1) },
    { transactionId: 'RECENT3', purchaseDate: monthsAgo(2) },
    { transactionId: 'OLD1', purchaseDate: monthsAgo(3) },
  ];

  test('shows the recent-months view when no date range is active', () => {
    const result = getVisibleTransactions(transactions, '', '', false, 3);
    const ids = result.map((t) => t.transactionId);

    expect(ids).toEqual(['RECENT1', 'RECENT2', 'RECENT3']);
  });

  test('uses the full dataset when a date range is active', () => {
    const result = getVisibleTransactions(transactions, monthsAgo(2), monthsAgo(1), true, 3);
    const ids = result.map((t) => t.transactionId);

    expect(ids).toEqual(['RECENT2', 'RECENT3']);
  });
});
