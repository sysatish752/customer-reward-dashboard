import { useState, useMemo } from 'react';

const formatDateValue = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const parseDateValue = (value) => {
  if (!value) return null;

  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
};

export const normalizeToDateValue = (value) => {
  if (!value) return '';

  const parsed = parseDateValue(value);
  if (!parsed || Number.isNaN(parsed.getTime())) return '';

  return formatDateValue(parsed);
};

export const getMaxEndDate = (startDate, today = new Date()) => {
  if (!startDate) return '';

  const parsedStart = parseDateValue(startDate);
  if (!parsedStart) return '';

  const threeMonthsLater = new Date(parsedStart.getFullYear(), parsedStart.getMonth() + 3, parsedStart.getDate());
  const maxAllowed = threeMonthsLater > today ? today : threeMonthsLater;

  return formatDateValue(maxAllowed);
};

const deriveDateBounds = (transactions) => {
  if (!transactions.length) return { minDate: '', maxDate: '' };

  const dates = transactions.map((tx) => tx.purchaseDate).sort();
  return {
    minDate: dates[0],
    maxDate: dates[dates.length - 1],
  };
};

const useDateRange = (transactions) => {

  const { minDate, maxDate } = useMemo(
    () => deriveDateBounds(transactions),
    [transactions]
  );

  const [startDate, setStartDate] = useState('');
  const [endDate,   setEndDate]   = useState('');

  const today = useMemo(() => new Date(), []);
  const maxStartDate = useMemo(() => formatDateValue(today), [today]);

  const maxEndDate = useMemo(() => getMaxEndDate(startDate, today), [startDate, today]);

  const handleStartDateChange = (e) => {
    const nextStart = normalizeToDateValue(e.target.value);
    const safeStart = nextStart > formatDateValue(today) ? formatDateValue(today) : nextStart;
    setStartDate(safeStart);

    if (!safeStart) {
      setEndDate('');
      return;
    }

    const maxEnd = getMaxEndDate(safeStart, today);
    if (endDate && endDate > maxEnd) {
      setEndDate(maxEnd);
    } else if (endDate && safeStart > endDate) {
      setEndDate(safeStart);
    }
  };

  const handleEndDateChange = (e) => {
    const nextEnd = normalizeToDateValue(e.target.value);

    if (!nextEnd) {
      setEndDate('');
      return;
    }

    const safeEnd = nextEnd > formatDateValue(today) ? formatDateValue(today) : nextEnd;
    const maxEnd = getMaxEndDate(startDate, today);
    const cappedEnd = safeEnd > maxEnd ? maxEnd : safeEnd;
    setEndDate(cappedEnd);

    if (startDate && cappedEnd < startDate) {
      setStartDate(cappedEnd);
    }
  };

  const handleReset = () => {
    setStartDate('');
    setEndDate('');
  };

  const isFiltered = Boolean(startDate || endDate);

  return {
    startDate,
    endDate,
    minDate,
    maxDate,
    maxStartDate,
    maxEndDate,
    handleStartDateChange,
    handleEndDateChange,
    handleReset,
    isFiltered,
  };
};

export default useDateRange;
