import React from 'react';
import StatusBadge from './StatusBadge';

const ProductCard = ({ product, onClick }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const categoryMap = {
      'Apparel': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'Electronics': 'bg-blue-100 text-blue-700 border-blue-200',
      'Packaging': 'bg-green-100 text-green-700 border-green-200',
      'Home Goods': 'bg-pink-100 text-pink-700 border-pink-200',
      'Building Materials': 'bg-purple-100 text-purple-700 border-purple-200',
    };
    return categoryMap[category] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  return (
    <div
      onClick={onClick}
      className="bg-white border border-institutional-gray-200 rounded-xl p-6 cursor-pointer card-hover shadow-soft hover:border-institutional-accent focus:outline-none focus:ring-2 focus:ring-institutional-accent focus:ring-offset-2 relative overflow-hidden group"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {/* Subtle gradient accent on hover */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-institutional-accent to-institutional-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
      
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-institutional-gray-900 mb-3 group-hover:text-institutional-accent transition-colors">
            {product.name}
          </h3>
          
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getCategoryColor(product.category)}`}>
              {product.category}
            </span>
            {product.evidenceCount > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {product.evidenceCount} evidence
              </span>
            )}
          </div>
          
          <p className="text-sm text-institutional-gray-600 flex items-center gap-2">
            <svg className="w-4 h-4 text-institutional-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span className="font-medium">Producer:</span> {product.producer}
          </p>
        </div>
        <StatusBadge status={product.status} />
      </div>
      
      <div className="pt-4 border-t border-institutional-gray-100 flex items-center justify-between">
        <p className="text-xs text-institutional-gray-500 flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated {formatDate(product.lastUpdated)}
        </p>
        <span className="text-xs text-institutional-gray-400 group-hover:text-institutional-accent transition-colors flex items-center gap-1">
          View details
          <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </div>
  );
};

export default ProductCard;

