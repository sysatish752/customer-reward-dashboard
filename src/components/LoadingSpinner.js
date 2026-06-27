const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-[300px]">
    <div className="flex flex-col items-center gap-3">
      <div
        className="w-10 h-10 rounded-full border-4 border-indigo-100 border-t-indigo-500 animate-spin"
        role="status"
        aria-label="Loading"
      />
      <p className="text-sm text-gray-500">Loading transactions…</p>
    </div>
  </div>
);
export default LoadingSpinner;
