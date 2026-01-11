import React from 'react';
import StatusBadge from './StatusBadge';

const ProductDetail = ({ product, onBack }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatShortDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="mb-6 text-sm text-institutional-accent hover:text-institutional-accent-hover font-medium focus:outline-none focus:ring-2 focus:ring-institutional-accent focus:ring-offset-2 rounded-lg px-4 py-2 transition-smooth flex items-center gap-2 hover:bg-institutional-accent-light/30 group"
      >
        <svg
          className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Products
      </button>

      {/* Product Header */}
      <div className="bg-white border border-institutional-gray-200 rounded-xl p-8 mb-6 shadow-medium">
        <div className="flex items-start justify-between p-8 mb-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-institutional-gray-900 mb-4 bg-gradient-to-r from-institutional-gray-900 to-institutional-gray-700 bg-clip-text text-transparent">
              {product.name}
            </h1>
            <div className="flex flex-wrap gap-3 mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-200">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                {product.category}
              </span>
              {product.evidenceCount > 0 && (
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium border border-green-200">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {product.evidenceCount} Evidence File{product.evidenceCount !== 1 ? 's' : ''}
                </span>
              )}
            </div>
            <div className="space-y-2 text-sm text-institutional-gray-600">
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 text-institutional-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span className="font-medium">Producer:</span> {product.producer}
              </p>
            </div>
          </div>
          <StatusBadge status={product.status} />
        </div>

        {/* Disclaimer */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-5 m-4 shadow-soft">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-blue-900 mb-1">Important Notice</p>
              <p className="text-sm text-blue-800 leading-relaxed">
                This page presents producer-declared information; it is not certification or verification. Hedamo does not verify the accuracy of information provided by producers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Disclosure Summary */}
      <div className="bg-white border border-institutional-gray-200 rounded-xl p-6 mb-6 shadow-medium">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-institutional-accent to-institutional-primary rounded-full"></div>
          <h2 className="text-xl font-bold text-institutional-gray-900">
            Disclosure Summary
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-100 shadow-soft">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center shadow-sm">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                  Declared By
                </p>
              </div>
            </div>
            <p className="text-base font-semibold text-blue-900">
              {product.declaredBy}
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-5 border border-amber-100 shadow-soft">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center shadow-sm">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide">
                  Declared Date
                </p>
              </div>
            </div>
            <p className="text-base font-semibold text-amber-900">
              {formatDate(product.declaredDate)}
            </p>
          </div>
          
          <div className={`rounded-xl p-5 border shadow-soft ${
            product.evidenceCount > 0 
              ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-100' 
              : 'bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200'
          }`}>
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-sm ${
                product.evidenceCount > 0 ? 'bg-green-500' : 'bg-gray-400'
              }`}>
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className={`text-xs font-semibold uppercase tracking-wide ${
                  product.evidenceCount > 0 ? 'text-green-600' : 'text-gray-600'
                }`}>
                  Evidence
                </p>
              </div>
            </div>
            <p className={`text-base font-semibold ${
              product.evidenceCount > 0 ? 'text-green-900' : 'text-gray-700'
            }`}>
              {product.evidenceCount > 0
                ? `${product.evidenceCount} file${product.evidenceCount !== 1 ? 's' : ''} provided`
                : 'No files attached'}
            </p>
          </div>
        </div>
      </div>

      {/* Version History */}
      <div className="bg-white border border-institutional-gray-200 rounded-xl p-6 shadow-medium">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-institutional-accent to-institutional-primary rounded-full"></div>
          <h2 className="text-xl font-bold text-institutional-gray-900">
            Version History
          </h2>
        </div>
        <div className="space-y-4">
          {product.versions.map((version, index) => (
            <div
              key={version.version}
              className={`relative pl-6 pb-4 ${index !== product.versions.length - 1 ? 'border-l-2 border-institutional-gray-200' : ''}`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-1 w-3 h-3 bg-institutional-accent rounded-full border-2 border-white shadow-sm transform -translate-x-[7px]"></div>
              
              <div className="bg-gradient-to-br from-institutional-gray-50 to-white rounded-lg p-4 border border-institutional-gray-100 shadow-soft">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-institutional-gray-400 text-white text-xs font-bold shadow-sm">
                      v{version.version}
                    </span>
                    <StatusBadge status={version.status} />
                  </div>
                  <span className="text-xs text-institutional-gray-500 font-medium flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {formatShortDate(version.date)}
                  </span>
                </div>
                <p className="text-sm text-institutional-gray-700 leading-relaxed">
                  {version.changes}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Disclaimer Footer */}
      <div className="mt-6 bg-gradient-to-r from-institutional-gray-50 to-blue-50/50 border border-institutional-gray-200 rounded-xl p-6 shadow-soft">
        <p className="text-xs text-institutional-gray-600 leading-relaxed text-center">
          All information presented on this page is producer-reported and has not been verified or endorsed by Hedamo.
          Producers are responsible for the accuracy of their disclosures.
        </p>
      </div>
    </div>
  );
};

export default ProductDetail;

