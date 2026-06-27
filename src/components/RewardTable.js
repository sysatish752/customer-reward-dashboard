import PropTypes          from 'prop-types';
import { formatMonthYear } from '../utils/formatDate';
import SortableHeader     from './SortableHeader';
import useSortableTable   from '../hooks/useSortableTable';

const COLUMNS = [
  { label: 'Customer ID',  sortKey: 'customerId'   },
  { label: 'Name',         sortKey: 'customerName' },
  { label: 'Month / Year', sortKey: 'month'        },
  { label: 'Reward Points', sortKey: 'rewardPoints' },
];

const RewardTable = ({ rewardsByMonth }) => {
  const { sortedData, sortKey, sortDirection, handleSort } =
    useSortableTable(rewardsByMonth, 'month', 'desc');

  return (
    <section>
      <h2 className="text-base font-semibold text-gray-900 mb-3">
        Monthly Rewards
      </h2>
      <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {COLUMNS.map((col) => (
                <SortableHeader
                  key={col.label}
                  label={col.label}
                  columnKey={col.sortKey}
                  sortKey={sortKey}
                  sortDirection={sortDirection}
                  onSort={handleSort}
                />
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {sortedData.map((row) => (
              <tr
                key={`${row.customerId}-${row.year}-${row.month}`}
                className="hover:bg-indigo-50 transition-colors duration-100"
              >
                <td className="px-5 py-3 text-gray-500 font-mono text-xs">{row.customerId}</td>
                <td className="px-5 py-3 text-gray-800 font-medium">{row.customerName}</td>
                <td className="px-5 py-3 text-gray-600">{formatMonthYear(row.month, row.year)}</td>
                <td className="px-5 py-3">
                  <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                    {row.rewardPoints} pts
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {sortedData.length === 0 && (
          <p className="px-5 py-8 text-center text-sm text-gray-400">
            No reward data for the selected period.
          </p>
        )}
      </div>
    </section>
  );
};

RewardTable.propTypes = {
  rewardsByMonth: PropTypes.arrayOf(
    PropTypes.shape({
      customerId:   PropTypes.string.isRequired,
      customerName: PropTypes.string.isRequired,
      month:        PropTypes.number.isRequired,
      year:         PropTypes.number.isRequired,
      rewardPoints: PropTypes.number.isRequired,
    })
  ).isRequired,
};

export default RewardTable;
