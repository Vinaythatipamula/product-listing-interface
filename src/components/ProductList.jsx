import React, { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import SearchBar from './SearchBar';
import FilterBar from './FilterBar';
import EmptyState from './EmptyState';
import LoadingSkeleton from './LoadingSkeleton';

const ProductList = ({ products, onProductSelect, isLoading }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  // Extract unique categories
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(products.map((p) => p.category))];
    return uniqueCategories.sort();
  }, [products]);

  // Calculate stats
  const stats = useMemo(() => {
    return {
      total: products.length,
      published: products.filter(p => p.status === 'Published').length,
      submitted: products.filter(p => p.status === 'Submitted').length,
      draft: products.filter(p => p.status === 'Draft').length,
      withEvidence: products.filter(p => p.evidenceCount > 0).length,
    };
  }, [products]);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products;

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.producer.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter((product) => product.category === selectedCategory);
    }

    // Status filter
    if (selectedStatus !== 'All') {
      filtered = filtered.filter((product) => product.status === selectedStatus);
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'name') {
        const comparison = a.name.localeCompare(b.name);
        return sortOrder === 'asc' ? comparison : -comparison;
      } else {
        // sort by date
        const dateA = new Date(a.lastUpdated);
        const dateB = new Date(b.lastUpdated);
        const comparison = dateA - dateB;
        return sortOrder === 'asc' ? comparison : -comparison;
      }
    });

    return sorted;
  }, [products, searchQuery, selectedCategory, selectedStatus, sortBy, sortOrder]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedStatus('All');
  };

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  return (
    <div>
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-xl p-5 border border-institutional-gray-200 shadow-soft">
          <div className="text-2xl font-bold text-institutional-gray-900">{stats.total}</div>
          <div className="text-xs text-institutional-gray-500 mt-1">Total Products</div>
        </div>
        <div className="bg-blue-50 rounded-xl p-5 border border-blue-200 shadow-soft">
          <div className="text-2xl font-bold text-blue-700">{stats.published}</div>
          <div className="text-xs text-blue-600 mt-1">Published</div>
        </div>
        <div className="bg-amber-50 rounded-xl p-5 border border-amber-200 shadow-soft">
          <div className="text-2xl font-bold text-amber-700">{stats.submitted}</div>
          <div className="text-xs text-amber-600 mt-1">Submitted</div>
        </div>
        <div className="bg-gray-100 rounded-xl p-5 border border-gray-300 shadow-soft">
          <div className="text-2xl font-bold text-gray-700">{stats.draft}</div>
          <div className="text-xs text-gray-600 mt-1">Draft</div>
        </div>
        <div className="bg-green-50 rounded-xl p-5 border border-green-200 shadow-soft">
          <div className="text-2xl font-bold text-green-700">{stats.withEvidence}</div>
          <div className="text-xs text-green-600 mt-1">With Evidence</div>
        </div>
      </div>

      <div className="mb-6">
        <SearchBar 
          value={searchQuery} 
          onChange={setSearchQuery}
          resultCount={filteredAndSortedProducts.length}
        />
      </div>

      <FilterBar
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        sortBy={sortBy}
        onSortChange={setSortBy}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        onClearFilters={handleClearFilters}
      />

      {filteredAndSortedProducts.length === 0 ? (
        <EmptyState
          message="No products found"
          description={
            searchQuery || selectedCategory !== 'All' || selectedStatus !== 'All'
              ? "Try adjusting your search or filters to see more results."
              : "No products are available at this time."
          }
        />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-institutional-gray-600 font-medium">
              Showing <span className="text-institutional-accent font-semibold">{filteredAndSortedProducts.length}</span> product{filteredAndSortedProducts.length !== 1 ? 's' : ''}
            </div>
            {filteredAndSortedProducts.length !== products.length && (
              <div className="text-xs text-institutional-gray-500">
                Filtered from {products.length} total
              </div>
            )}
          </div>
          {filteredAndSortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => onProductSelect(product)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;

