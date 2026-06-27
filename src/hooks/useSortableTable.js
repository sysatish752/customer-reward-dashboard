import { useState } from 'react';

const sortData = (data, key, direction) => {
  if (!key) return data;

  return [...data].sort((a, b) => {
    const valA = a[key];
    const valB = b[key];

    if (typeof valA === 'number' && typeof valB === 'number') {
      return direction === 'asc' ? valA - valB : valB - valA;
    }

    if (typeof valA === 'string' && typeof valB === 'string') {
      const cmp = valA.localeCompare(valB);
      return direction === 'asc' ? cmp : -cmp;
    }

    return 0;
  });
};

const useSortableTable = (data, defaultKey = '', defaultDirection = 'asc') => {
  const [sortKey,       setSortKey]       = useState(defaultKey);
  const [sortDirection, setSortDirection] = useState(defaultDirection);

  const handleSort = (key) => {
    if (key === sortKey) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const sortedData = sortData(data, sortKey, sortDirection);

  return { sortedData, sortKey, sortDirection, handleSort };
};

export default useSortableTable;
