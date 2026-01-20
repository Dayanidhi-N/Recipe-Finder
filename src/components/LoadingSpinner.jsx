const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative w-12 h-12">
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border-2 border-gray-200"></div>

        {/* Spinning ring */}
        <div className="absolute inset-0 rounded-full border-2 border-t-[#4CB056] border-r-[#E8CF4D] animate-spin"></div>
      </div>

      <p className="mt-4 text-sm text-gray-400 font-medium">
        Loading recipes...
      </p>
    </div>
  );
};

export default LoadingSpinner;
