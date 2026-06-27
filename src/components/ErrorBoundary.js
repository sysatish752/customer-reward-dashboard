import React from 'react';
import PropTypes from 'prop-types';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught an error', error, errorInfo);
  }

  render() {
    const { hasError, error } = this.state;

    if (hasError) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
          <div className="max-w-xl w-full rounded-xl border border-red-200 bg-red-50 p-8 text-red-700 shadow-sm">
            <h1 className="text-2xl font-semibold">Something went wrong</h1>
            <p className="mt-3 text-sm text-red-700/90">
              An unexpected error occurred while rendering the application.
            </p>
            <pre className="mt-4 rounded-lg bg-white p-4 text-xs text-gray-700 overflow-x-auto border border-gray-200">
              {error?.message ?? 'Unknown error.'}
            </pre>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ErrorBoundary;
