import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import PropTypes from 'prop-types';

const SortableHeader = ({ label, columnKey, sortKey, sortDirection, onSort }) => {

  if (!columnKey) {
    return (
      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
        {label}
      </th>
    );
  }

  const isActive = sortKey === columnKey;

  return (
    <th
      className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide cursor-pointer select-none group"
      onClick={() => onSort(columnKey)}
      aria-sort={isActive ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'}
    >
      <span className="inline-flex items-center gap-1.5">
        <span className={isActive ? 'text-indigo-600' : 'text-gray-500 group-hover:text-gray-700'}>
          {label}
        </span>

        <span className="inline-flex flex-col leading-none" aria-hidden="true">
          <ChevronUpIcon
            className={
              isActive && sortDirection === 'asc'
                ? 'h-3 w-3 text-indigo-600'
                : 'h-3 w-3 text-gray-300 group-hover:text-gray-400'
            }
            aria-hidden="true"
          />

          <ChevronDownIcon
            className={
              isActive && sortDirection === 'desc'
                ? 'h-3 w-3 text-indigo-600'
                : 'h-3 w-3 text-gray-300 group-hover:text-gray-400'
            }
            aria-hidden="true"
          />
        </span>
      </span>
    </th>
  );
};

SortableHeader.propTypes = {
  label:         PropTypes.string.isRequired,
  columnKey:     PropTypes.string,
  sortKey:       PropTypes.string.isRequired,
  sortDirection: PropTypes.oneOf(['asc', 'desc']).isRequired,
  onSort:        PropTypes.func.isRequired,
};

SortableHeader.defaultProps = {
  columnKey: null,
};

export default SortableHeader;
