import logger from '../utils/logger';

const DATA_URL = '/data/transactions.json';
let cachedTransactions = null;
let fetchPromise = null;

export const fetchTransactions = () => {
  if (cachedTransactions) {
    return Promise.resolve(cachedTransactions);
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
      cachedTransactions = data;
      logger.info('fetchTransactions resolved', { count: data.length });
      return data;
    })
    .catch((error) => {
      fetchPromise = null;
      throw error;
    });

  return fetchPromise;
};
