import { InformationCircleIcon, XMarkIcon } from '@heroicons/react/24/outline';
import PropTypes from 'prop-types';

const DateRangeFilter = ({
  startDate,
  endDate,
  minDate,
  maxDate,
  maxStartDate,
  onStartDateChange,
  onEndDateChange,
  onReset,
  isFiltered,
  maxEndDate,
  transactions, // full (baseline) set
  filteredTransactions, // date-range filtered set
}) => {
  const totalCount = Array.isArray(transactions) ? transactions.length : 0;
  const filteredCount = Array.isArray(filteredTransactions) ? filteredTransactions.length : 0;

  return (
  <div className="bg-gradient-to-br from-slate-50 via-white to-indigo-50 rounded-3xl border border-slate-200 shadow-xl px-6 py-5">
    <div className="flex flex-col gap-4 sm:gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-[0.2em]">
            Date range filter
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          {isFiltered
            ? `${filteredCount} of ${totalCount} transactions shown`
            : `${totalCount} transactions total`
          }
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <div className="flex flex-col gap-2">
          <label htmlFor="startDate" className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
            From
          </label>
          <input
            id="startDate"
            type="date"
            value={startDate}
            min={minDate}
            max={maxStartDate}
            onChange={onStartDateChange}
            className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent"
          />
        </div>

        <div className="flex flex-col justify-end gap-2 sm:items-center">
          {isFiltered ? (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-100 transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              <XMarkIcon className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
          ) : (
            <span className="text-xs text-slate-500">Select a range to filter</span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="endDate" className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
            To
          </label>
          <input
            id="endDate"
            type="date"
            value={endDate}
            min={startDate || minDate}
            max={startDate ? (maxEndDate || maxDate) : maxDate}
            onChange={onEndDateChange}
            className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent"
          />
        </div>
      </div>

      {isFiltered && filteredCount === 0 && (
        <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 flex items-start gap-2">
          <InformationCircleIcon className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          No transactions were found for the selected month range. Please choose a different start/end month within the 3-month window or click Reset.
        </p>
      )}
    </div>
  </div>
  );
};

DateRangeFilter.propTypes = {
  startDate:         PropTypes.string.isRequired,
  endDate:           PropTypes.string.isRequired,
  minDate:           PropTypes.string.isRequired,
  maxDate:           PropTypes.string.isRequired,
  maxStartDate:      PropTypes.string.isRequired,
  onStartDateChange: PropTypes.func.isRequired,
  onEndDateChange:   PropTypes.func.isRequired,
  onReset:           PropTypes.func.isRequired,
  isFiltered:        PropTypes.bool.isRequired,
  maxEndDate:        PropTypes.string,
  transactions:           PropTypes.array.isRequired,
  filteredTransactions:   PropTypes.array.isRequired,
};

export default DateRangeFilter;
