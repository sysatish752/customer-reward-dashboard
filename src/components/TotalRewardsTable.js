import PropTypes        from 'prop-types';
import SortableHeader   from './SortableHeader';
import useSortableTable from '../hooks/useSortableTable';

const COLUMNS = [
  { label: 'Customer Name',       sortKey: 'customerName' },
  { label: 'Total Reward Points', sortKey: 'rewardPoints' },
];

const TotalRewardsTable = ({ totalsByCustomer }) => {
  const { sortedData, sortKey, sortDirection, handleSort } =
    useSortableTable(totalsByCustomer, 'rewardPoints', 'desc');

  return (
    <section>
      <h2 className="text-base font-semibold text-gray-900 mb-3">
        Total Rewards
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
            {sortedData.map((row, idx) => (
              <tr
                key={row.customerId}
                className="hover:bg-indigo-50 transition-colors duration-100"
              >
                <td className="px-5 py-3 text-gray-800 font-medium">
                  {idx === 0 && sortKey === 'rewardPoints' && sortDirection === 'desc' && (
                    <span className="mr-2 text-amber-400" aria-label="Top earner">★</span>
                  )}
                  {row.customerName}
                </td>
                <td className="px-5 py-3">
                  <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-sm font-bold text-indigo-700">
                    {row.rewardPoints} pts
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {sortedData.length === 0 && (
          <p className="px-5 py-8 text-center text-sm text-gray-400">
            No reward totals available.
          </p>
        )}
      </div>
    </section>
  );
};

TotalRewardsTable.propTypes = {
  totalsByCustomer: PropTypes.arrayOf(
    PropTypes.shape({
      customerId:   PropTypes.string.isRequired,
      customerName: PropTypes.string.isRequired,
      rewardPoints: PropTypes.number.isRequired,
    })
  ).isRequired,
};

export default TotalRewardsTable;
