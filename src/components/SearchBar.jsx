import React from 'react';

const SearchBar = ({ value, onChange, placeholder = 'Search products...', resultCount }) => {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
        <svg
          className="w-5 h-5 text-institutional-gray-400 visible"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-12 pr-4 py-3.5 border border-institutional-gray-300 rounded-xl text-sm text-institutional-gray-900 placeholder-institutional-gray-400 bg-white shadow-soft focus:outline-none focus:ring-2 focus:ring-institutional-accent focus:border-transparent focus:shadow-hover transition-all"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute inset-y-0 right-0 flex items-center pr-4 text-institutional-gray-400 hover:text-institutional-gray-600 transition-colors"
          aria-label="Clear search"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
      {resultCount !== undefined && value && (
        <div className="absolute -bottom-6 left-0 text-xs text-institutional-gray-500 mt-1">
          {resultCount} result{resultCount !== 1 ? 's' : ''} found
        </div>
      )}
    </div>
  );
};

export default SearchBar;

