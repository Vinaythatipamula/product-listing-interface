import React from 'react';

const EmptyState = ({ message, description }) => {
  return (
    <div className="text-center py-20 px-4">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-institutional-gray-100 to-institutional-gray-200 mb-6 shadow-soft">
        <svg
          className="h-10 w-10 text-institutional-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
          />
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-institutional-gray-900 mb-3">
        {message}
      </h3>
      {description && (
        <p className="text-sm text-institutional-gray-500 max-w-md mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

export default EmptyState;

