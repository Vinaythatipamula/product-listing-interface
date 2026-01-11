import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div className="space-y-4">
      {/* Stats skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="bg-white border border-institutional-gray-200 rounded-xl p-4 shadow-soft animate-pulse"
          >
            <div className="h-8 bg-institutional-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-institutional-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
      
      {/* Cards skeleton */}
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="bg-white border border-institutional-gray-200 rounded-xl p-6 shadow-soft animate-pulse"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="h-6 bg-institutional-gray-200 rounded w-3/4 mb-3"></div>
              <div className="flex gap-2 mb-3">
                <div className="h-6 bg-institutional-gray-200 rounded-full w-24"></div>
                <div className="h-6 bg-institutional-gray-200 rounded-full w-32"></div>
              </div>
              <div className="h-4 bg-institutional-gray-200 rounded w-1/2"></div>
            </div>
            <div className="h-7 w-24 bg-institutional-gray-200 rounded-full"></div>
          </div>
          <div className="pt-4 border-t border-institutional-gray-100 flex items-center justify-between">
            <div className="h-3 bg-institutional-gray-200 rounded w-1/4"></div>
            <div className="h-3 bg-institutional-gray-200 rounded w-20"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;

