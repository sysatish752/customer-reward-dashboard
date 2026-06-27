# Customer Rewards Dashboard

This is a small React app that calculates reward points for customers and shows totals across the last three calendar months.

---

## Getting started

```bash
npm install
npm start
```

Then open the app in your browser at the address shown by the dev server.

To run tests:

```bash
npm test
```

To check code quality:

```bash
npm run lint
```
---
## Application Screenshots

| Scenario | Screenshot |
| **Loading State** | ![Loading](public/assets/Loading.png) |
| **Data Display** | ![Tables](public/assets/Total-Reward.png) <br> ![Monthly](public/assets/Monthly-Reward.png) <br> ![Transactions](public/assets/Transaction-Table.png) |
| **API Error** | ![Error](public/assets/API-error.png) |
| **Empty Data** | ![Empty](public/assets/Empty-Data.png) |


## What it does

The app fetches transaction data, computes reward points, and displays:

- a full transaction list
- monthly rewards per customer
- total rewards per customer

The rewards logic is intentionally simple and easy to verify.

### Reward points rules

- Customers earn 1 point per $1 over $50.
- 2 points per $1 over $100.
- Points are always floored, not rounded:
  - $100.20 becomes 50 points
  - $100.90 also becomes 50 points

The points rate is stored in `src/constants/rewards.js` so it is not hardcoded in multiple places.

### Month grouping

Transactions are grouped by both year and month, so the same month name in different years is never combined. For example, December 2023 and December 2024 are treated separately.

### State handling

Data loading and error handling are managed by the custom hook `src/hooks/useRewards.js`, which keeps three pieces of state:

- `transactions` — the raw response from the API
- `loading` — whether the fetch is in progress
- `error` — any fetch failure message

The app derives filtered, sorted, and aggregated views at render time in `App.js` rather than storing them in state.

### Code style choices

- Uses `Array.map`, `Array.reduce`, and `Array.filter` for all data transformation
- Avoids `for`, `forEach`, and `for...of` loops
- Keeps data immutable by returning new arrays/objects instead of mutating existing ones

---

## Project structure

```
src/
├── api/
│   └── rewardsApi.js          Simulated async fetch implementation
├── components/
│   ├── DateRangeFilter.js     Filters transactions by date range
│   ├── ErrorBoundary.js       Shows an error if the API call fails
│   ├── ErrorMessage.js       Shows an error if the API call fails
│   ├── LoadingSpinner.js     Shown while the data is loading
│   ├── RewardTable.js        Shows monthly points per customer
│   ├── SortableHeader.js     Table header sorting helper
│   ├── TotalRewardsTable.js  Shows total points per customer
│   └── TransactionTable.js   Shows the raw transaction list
├── constants/
│   └── rewards.js             Defines MONTHS_TO_SHOW
├── hooks/
│   ├── useDateRange.js        Manages date range selection state
│   ├── useRewards.js          Fetches data and manages loading/error state
│   └── useSortableTable.js    Manages sortable table state
├── utils/
│   ├── calculateRewards.js    Pure reward calculation functions
│   ├── formatDate.js          Formats dates for display
│   ├── logger.js              Console wrapper with prod silencing
│   └── sortTransactions.js    Sort and filter helpers
├── tests/
│   ├── calculateRewards.test.js
│   └── sortTransactions.test.js
├── App.js                    Main app component
└── index.js                   React application entry point
```

---

## Notes

- This app does not use Redux; the state is simple enough for a custom hook.
- It uses plain JavaScript with PropTypes for runtime validation.
- It avoids artificial delays by using `Promise.resolve()` for async behavior.
- Styling is handled with Tailwind CSS.
