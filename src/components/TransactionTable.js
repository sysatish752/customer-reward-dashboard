import PropTypes from 'prop-types';
import { formatDate } from '../utils/formatDate';
import { calculateRewardPoints } from '../utils/calculateRewards';
import SortableHeader from './SortableHeader';
import useSortableTable from '../hooks/useSortableTable';

const COLUMNS = [
  { label: 'Transaction ID', sortKey: 'transactionId' },
  { label: 'Customer Name',  sortKey: 'customerName' },
  { label: 'Purchase Date',  sortKey: 'purchaseDate' },
  { label: 'Product',        sortKey: 'productPurchased' },
  { label: 'Price',          sortKey: 'price' },
  { label: 'Points Earned',  sortKey: 'pointsEarned' },
];

const TransactionTable = ({ transactions }) => {
  const transactionsWithPoints = transactions.map((tx) => ({
    ...tx,
    pointsEarned: calculateRewardPoints(tx.price),
  }));

  const { sortedData, sortKey, sortDirection, handleSort } =
    useSortableTable(transactionsWithPoints, 'purchaseDate', 'desc');

  return (
    <section>
      <h2 className="text-base font-semibold text-gray-900 mb-3">
        Transactions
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
            {sortedData.map((tx) => (
              <tr
                key={tx.transactionId}
                className="hover:bg-indigo-50 transition-colors duration-100"
              >
                <td className="px-5 py-3 text-gray-400 font-mono text-xs">{tx.transactionId}</td>
                <td className="px-5 py-3 text-gray-800 font-medium">{tx.customerName}</td>
                <td className="px-5 py-3 text-gray-600">{formatDate(tx.purchaseDate)}</td>
                <td className="px-5 py-3 text-gray-700">{tx.productPurchased}</td>
                <td className="px-5 py-3 text-gray-700">${tx.price.toFixed(2)}</td>
                <td className="px-5 py-3">
                  <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                    {tx.pointsEarned} pts
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {sortedData.length === 0 && (
          <p className="px-5 py-8 text-center text-sm text-gray-400">
            No transactions found for the selected period.
          </p>
        )}
      </div>
    </section>
  );
};

TransactionTable.propTypes = {
  transactions: PropTypes.arrayOf(
    PropTypes.shape({
      transactionId:    PropTypes.string.isRequired,
      customerId:       PropTypes.string.isRequired,
      customerName:     PropTypes.string.isRequired,
      purchaseDate:     PropTypes.string.isRequired,
      productPurchased: PropTypes.string.isRequired,
      price:            PropTypes.number.isRequired,
    })
  ).isRequired,
};

export default TransactionTable;
