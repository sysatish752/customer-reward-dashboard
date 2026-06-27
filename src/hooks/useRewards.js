import { useState, useEffect } from 'react';
import { fetchTransactions }   from '../api/rewardsApi';
import logger                  from '../utils/logger';

const useRewards = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [error,        setError]        = useState(null);

  useEffect(() => {

    let cancelled = false;

    fetchTransactions()
      .then((data) => {
        if (!cancelled) setTransactions(data);
      })
      .catch((err) => {
        logger.error('useRewards: fetch failed', err);
        if (!cancelled) setError(err.message || 'Failed to load transaction data.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { transactions, loading, error };
};

export default useRewards;
