import { MONTHS_TO_SHOW } from '../constants/rewards';

export const sortByDate = (transactions) =>
  [...transactions].sort(
    (a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate)
  );

export const filterRecentMonths = (transactions, months = MONTHS_TO_SHOW) => {
  const now    = new Date();
  const cutoff = new Date(now.getFullYear(), now.getMonth() - (months - 1), 1);
  return transactions.filter((tx) => new Date(tx.purchaseDate) >= cutoff);
};

export const filterByDateRange = (transactions, startDate, endDate) => {
  const from = startDate ? new Date(startDate) : null;
  const to   = endDate   ? new Date(endDate + 'T23:59:59') : null;

  return transactions.filter((tx) => {
    const txDate     = new Date(tx.purchaseDate);
    const afterStart = from ? txDate >= from : true;
    const beforeEnd  = to   ? txDate <= to   : true;
    return afterStart && beforeEnd;
  });
};

export const getVisibleTransactions = (
  transactions,
  startDate,
  endDate,
  isFiltered,
  months = MONTHS_TO_SHOW
) => {
  if (!isFiltered) {
    return filterRecentMonths(transactions, months);
  }

  return filterByDateRange(transactions, startDate, endDate);
};
