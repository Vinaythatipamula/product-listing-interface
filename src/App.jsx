import React, { useState, useEffect } from 'react';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import { mockProducts } from './data/mockProducts';

function App() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading state
  useEffect(() => {
    setIsLoading(true);
    // Simulate API call delay
    const timer = setTimeout(() => {
      setProducts(mockProducts);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    // Scroll to top when viewing details
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-institutional-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-institutional-gray-200 shadow-soft">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-institutional-accent to-institutional-primary flex items-center justify-center shadow-medium">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-institutional-gray-900">
                Hedamo
              </h1>
              <p className="text-sm text-institutional-gray-600 mt-0.5">
                Product Disclosure Listing
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {selectedProduct ? (
          <ProductDetail
            product={selectedProduct}
            onBack={handleBackToList}
          />
        ) : (
          <ProductList
            products={products}
            onProductSelect={handleProductSelect}
            isLoading={isLoading}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-institutional-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <p className="text-xs text-institutional-gray-500 text-center">
            Hedamo is a disclosure platform. Information presented is producer-declared and not verified by Hedamo.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

