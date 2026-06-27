
export const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString(undefined, {
    year:  'numeric',
    month: 'short',
    day:   'numeric',
  });

export const formatMonthYear = (month, year) =>
  new Date(year, month - 1, 1).toLocaleDateString(undefined, {
    month: 'long',
    year:  'numeric',
  });
