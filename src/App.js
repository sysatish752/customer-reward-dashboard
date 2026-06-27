import useRewards from './hooks/useRewards';
import useDateRange from './hooks/useDateRange';
import { getVisibleTransactions } from './utils/sortTransactions';
import { aggregateRewardsByMonth, aggregateTotalRewards } from './utils/calculateRewards';
import { MONTHS_TO_SHOW } from './constants/rewards';
import DateRangeFilter from './components/DateRangeFilter';
import RewardTable from './components/RewardTable';
import TransactionTable  from './components/TransactionTable';
import TotalRewardsTable from './components/TotalRewardsTable';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';

const App = () => {
  const { transactions, loading, error } = useRewards();

  const allTransactions = Array.isArray(transactions) ? transactions : [];

  const {
    startDate,
    endDate,
    minDate,
    maxDate,
    maxStartDate,
    handleStartDateChange,
    handleEndDateChange,
    handleReset,
    isFiltered,
    maxEndDate,
  } = useDateRange(allTransactions);

  if (loading) return <LoadingSpinner />;
  if (error)   return <ErrorMessage message={error} />;

  const filteredTransactions = getVisibleTransactions(
    allTransactions,
    startDate,
    endDate,
    isFiltered,
    MONTHS_TO_SHOW
  );

  const rewardsByMonth   = aggregateRewardsByMonth(filteredTransactions);
  const totalsByCustomer = aggregateTotalRewards(rewardsByMonth);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-xl font-bold text-gray-900">Customer Rewards Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {isFiltered
              ? 'Showing results for the selected date range'
              : `Showing the last ${MONTHS_TO_SHOW} consecutive months of activity`
            }
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-8">

        {/* Date range picker — drives all three tables */}
        <DateRangeFilter
          startDate={startDate}
          endDate={endDate}
          minDate={minDate}
          maxDate={maxDate}
          maxStartDate={maxStartDate}
          onStartDateChange={handleStartDateChange}
          onEndDateChange={handleEndDateChange}
          onReset={handleReset}
          isFiltered={isFiltered}
          maxEndDate={maxEndDate}
          transactions={allTransactions}
          filteredTransactions={filteredTransactions}
        />

        <TotalRewardsTable totalsByCustomer={totalsByCustomer} />
        <RewardTable       rewardsByMonth={rewardsByMonth} />
        <TransactionTable  transactions={filteredTransactions} />

      </main>
    </div>
  );
};

export default App;
