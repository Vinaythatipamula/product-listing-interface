import React from 'react';

const FilterBar = ({ 
  categories, 
  selectedCategory, 
  onCategoryChange,
  selectedStatus,
  onStatusChange,
  sortBy,
  onSortChange,
  sortOrder,
  onSortOrderChange,
  onClearFilters
}) => {
  const statuses = ['All', 'Draft', 'Submitted', 'Published'];
  const hasActiveFilters = selectedCategory !== 'All' || selectedStatus !== 'All';

  return (
    <div className="bg-white border border-institutional-gray-200 rounded-xl p-6 mb-6 shadow-soft">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-institutional-gray-700 uppercase tracking-wide">
          Filters & Sort
        </h2>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-xs text-institutional-accent hover:text-institutional-accent-hover font-medium flex items-center gap-1 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Clear all
          </button>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-institutional-gray-700 mb-2">
            Category
          </label>
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className={`w-full px-4 py-2.5 border rounded-lg text-sm text-institutional-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-institutional-accent focus:border-transparent transition-smooth appearance-none ${
                selectedCategory !== 'All' 
                  ? 'border-institutional-accent bg-institutional-accent-light/30' 
                  : 'border-institutional-gray-300'
              }`}
            >
              <option value="All">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <svg className="w-5 h-5 text-institutional-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-sm font-medium text-institutional-gray-700 mb-2">
            Status
          </label>
          <div className="relative">
            <select
              value={selectedStatus}
              onChange={(e) => onStatusChange(e.target.value)}
              className={`w-full px-4 py-2.5 border rounded-lg text-sm text-institutional-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-institutional-accent focus:border-transparent transition-smooth appearance-none ${
                selectedStatus !== 'All' 
                  ? 'border-institutional-accent bg-institutional-accent-light/30' 
                  : 'border-institutional-gray-300'
              }`}
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <svg className="w-5 h-5 text-institutional-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Sort Controls */}
        <div>
          <label className="block text-sm font-medium text-institutional-gray-700 mb-2">
            Sort By
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                className="w-full px-4 py-2.5 border border-institutional-gray-300 rounded-lg text-sm text-institutional-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-institutional-accent focus:border-transparent transition-smooth appearance-none"
              >
                <option value="name">Name</option>
                <option value="date">Date</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <svg className="w-5 h-5 text-institutional-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            <button
              onClick={() => onSortOrderChange(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="px-4 py-2.5 border border-institutional-gray-300 rounded-lg text-sm font-medium text-institutional-gray-700 bg-white hover:bg-institutional-accent-light hover:border-institutional-accent hover:text-institutional-accent focus:outline-none focus:ring-2 focus:ring-institutional-accent focus:border-transparent transition-smooth flex items-center justify-center min-w-[48px]"
              aria-label={`Sort ${sortOrder === 'asc' ? 'descending' : 'ascending'}`}
            >
              {sortOrder === 'asc' ? '↑' : '↓'}
            </button>
          </div>
        </div>
      </div>
      
      {/* Active Filter Tags */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-institutional-gray-100">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-institutional-gray-500 font-medium">Active filters:</span>
            {selectedCategory !== 'All' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-institutional-accent-light text-institutional-accent rounded-full text-xs font-medium border border-institutional-accent/30">
                Category: {selectedCategory}
                <button
                  onClick={() => onCategoryChange('All')}
                  className="hover:text-institutional-accent-hover transition-colors"
                  aria-label="Remove category filter"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            )}
            {selectedStatus !== 'All' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-institutional-accent-light text-institutional-accent rounded-full text-xs font-medium border border-institutional-accent/30">
                Status: {selectedStatus}
                <button
                  onClick={() => onStatusChange('All')}
                  className="hover:text-institutional-accent-hover transition-colors"
                  aria-label="Remove status filter"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar;

