import logger from '../utils/logger';

const DATA_URL = '/data/transactions.json';
let transactionsData = null;
let fetchPromise = null;

export const fetchTransactions = () => {
  if (transactionsData) {
    return Promise.resolve(transactionsData);
  }

  if (fetchPromise) {
    return fetchPromise;
  }

  fetchPromise = fetch(DATA_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Unable to load transactions: ${response.status} ${response.statusText}`);
      }
      return response.json();
    })
    .then((data) => {
      transactionsData = data;
      logger.info('fetchTransactions resolved', { count: data.length });
      return data;
    })
    .catch((error) => {
      fetchPromise = null;
      throw error;
    });

  return fetchPromise;
};
