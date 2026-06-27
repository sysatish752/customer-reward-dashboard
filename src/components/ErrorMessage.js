import PropTypes from 'prop-types';

const ErrorMessage = ({ message }) => (
  <div
    role="alert"
    className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
  >
    <span className="mt-0.5 text-lg leading-none" aria-hidden="true">⚠</span>
    <div>
      <p className="font-medium">Could not load transaction data</p>
      <p className="mt-1 text-red-600">{message}</p>
    </div>
  </div>
);

ErrorMessage.propTypes = {
  message: PropTypes.string.isRequired,
};

export default ErrorMessage;
