export const calculateRewardPoints = (amount) => {
  // Guard clauses: non-number or negative amounts yield 0
  if (typeof amount !== 'number' || amount < 0) return 0;

  // Per spec: ignore cents — operate on whole dollars only
  const dollars = Math.floor(amount);

  if (dollars <= 50) return 0;

  if (dollars <= 100) {
    return dollars - 50; // 1 point per $1 over $50 up to $100
  }

  // dollars > 100: 50 points for $51-$100, then 2 points per $1 over $100
  return 50 + (dollars - 100) * 2;
};

export const aggregateRewardsByMonth = (transactions) =>
  Object.values(
    transactions.reduce((acc, tx) => {
      const date  = new Date(tx.purchaseDate);
      const month = date.getMonth() + 1;
      const year  = date.getFullYear();
      const key   = `${tx.customerId}-${year}-${month}`;

      // Build a new bucket object on first encounter, then accumulate points.
      const existing = acc[key] ?? {
        customerId:   tx.customerId,
        customerName: tx.customerName,
        month,
        year,
        rewardPoints: 0,
      };

      return {
        ...acc,
        [key]: {
          ...existing,
          rewardPoints: existing.rewardPoints + calculateRewardPoints(tx.price),
        },
      };
    }, {})
  );

/**
 * Reduces monthly reward rows into an overall total per customer.
 *
 * @param {Array<{ customerId: string, customerName: string, rewardPoints: number }>} monthlyRewards
 * @returns {Array<{ customerId: string, customerName: string, rewardPoints: number }>}
 */
export const aggregateTotalRewards = (monthlyRewards) =>
  Object.values(
    monthlyRewards.reduce((acc, row) => {
      const existing = acc[row.customerId] ?? {
        customerId:   row.customerId,
        customerName: row.customerName,
        rewardPoints: 0,
      };

      return {
        ...acc,
        [row.customerId]: {
          ...existing,
          rewardPoints: existing.rewardPoints + row.rewardPoints,
        },
      };
    }, {})
  );
