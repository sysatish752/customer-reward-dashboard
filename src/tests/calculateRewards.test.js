import {
  calculateRewardPoints,
  aggregateRewardsByMonth,
  aggregateTotalRewards,
} from '../utils/calculateRewards';

describe('calculateRewardPoints', () => {
  test('returns 50 points for a $100.00 purchase (baseline)', () => {
    expect(calculateRewardPoints(100)).toBe(50);
  });

  test('floors fractions — $100.20 earns 50 points', () => {
    expect(calculateRewardPoints(100.20)).toBe(50);
  });

  test('floors fractions — $100.90 earns 50 points', () => {
    expect(calculateRewardPoints(100.90)).toBe(50);
  });

  test('returns 250 points for a $200.00 purchase', () => {
    expect(calculateRewardPoints(200)).toBe(250);
  });

  test('returns 0 points for a $0.99 purchase', () => {
    expect(calculateRewardPoints(0.99)).toBe(0);
  });

  test('returns 0 points for a $0.00 purchase', () => {
    expect(calculateRewardPoints(0)).toBe(0);
  });

  test('returns 0 for negative amounts', () => {
    expect(calculateRewardPoints(-50)).toBe(0);
  });

  test('returns 0 for non-numeric input', () => {
    expect(calculateRewardPoints('not a number')).toBe(0);
  });

  test('handles large amounts correctly — $1200.00 → 2250 pts', () => {
    expect(calculateRewardPoints(1200)).toBe(2250);
  });
});

describe('aggregateRewardsByMonth', () => {
  const transactions = [
    {
      transactionId: 'T1',
      customerId: 'C1',
      customerName: 'Alice',
      purchaseDate: '2024-04-10',
      price: 100,
    },
    {
      transactionId: 'T2',
      customerId: 'C1',
      customerName: 'Alice',
      purchaseDate: '2024-04-25',
      price: 200,
    },
    {
      transactionId: 'T3',
      customerId: 'C1',
      customerName: 'Alice',
      purchaseDate: '2024-05-05',
      price: 100,
    },
    {
      transactionId: 'T4',
      customerId: 'C2',
      customerName: 'Bob',
      purchaseDate: '2024-04-15',
      price: 400,
    },
  ];

  test('groups Alice\'s April transactions into a single bucket', () => {
    const result = aggregateRewardsByMonth(transactions);
    const aliceApril = result.find(
      (r) => r.customerId === 'C1' && r.month === 4 && r.year === 2024
    );

    expect(aliceApril.rewardPoints).toBe(300);
  });

  test('creates a separate bucket for Alice in May', () => {
    const result = aggregateRewardsByMonth(transactions);
    const aliceMay = result.find(
      (r) => r.customerId === 'C1' && r.month === 5 && r.year === 2024
    );

    expect(aliceMay.rewardPoints).toBe(50);
  });

  test('does not merge different customers in the same month', () => {
    const result = aggregateRewardsByMonth(transactions);
    const bobApril = result.find(
      (r) => r.customerId === 'C2' && r.month === 4 && r.year === 2024
    );

    expect(bobApril.rewardPoints).toBe(650);
  });

  test('does not merge December 2023 with December 2024 (cross-year safety)', () => {
    const crossYearData = [
      {
        transactionId: 'TX1',
        customerId: 'C3',
        customerName: 'Carol',
        purchaseDate: '2023-12-01',
        price: 100,
      },
      {
        transactionId: 'TX2',
        customerId: 'C3',
        customerName: 'Carol',
        purchaseDate: '2024-12-01',
        price: 200,
      },
    ];
    const result = aggregateRewardsByMonth(crossYearData);

    expect(result).toHaveLength(2);
    const dec2023 = result.find((r) => r.year === 2023 && r.month === 12);
    const dec2024 = result.find((r) => r.year === 2024 && r.month === 12);

    expect(dec2023.rewardPoints).toBe(50);
    expect(dec2024.rewardPoints).toBe(250);
  });

  test('returns an empty array for empty input', () => {
    expect(aggregateRewardsByMonth([])).toEqual([]);
  });
});

describe('aggregateTotalRewards', () => {
  const monthlyRewards = [
    {
      customerId: 'C1',
      customerName: 'Alice',
      month: 4,
      year: 2024,
      rewardPoints: 150,
    },
    {
      customerId: 'C1',
      customerName: 'Alice',
      month: 5,
      year: 2024,
      rewardPoints: 50,
    },
    {
      customerId: 'C2',
      customerName: 'Bob',
      month: 4,
      year: 2024,
      rewardPoints: 200,
    },
  ];

  test('sums Alice\'s April + May points into a single total', () => {
    const result = aggregateTotalRewards(monthlyRewards);
    const alice = result.find((r) => r.customerId === 'C1');

    expect(alice.rewardPoints).toBe(200);
  });

  test('keeps Bob\'s total separate from Alice\'s', () => {
    const result = aggregateTotalRewards(monthlyRewards);
    const bob = result.find((r) => r.customerId === 'C2');

    expect(bob.rewardPoints).toBe(200);
  });

  test('returns an empty array for empty input', () => {
    expect(aggregateTotalRewards([])).toEqual([]);
  });
});
