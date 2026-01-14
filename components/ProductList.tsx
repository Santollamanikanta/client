import React, { useState } from 'react';
import type { Product, ProductVariant } from '../types';
import { ProductCard } from './ProductCard';
import { QuickViewModal } from './QuickViewModal';

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}

export const ProductList: React.FC<ProductListProps> = ({ products, onAddToCart }) => {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const handleQuickView = (product: Product) => {
    setQuickViewProduct(product);
  };

  const handleCloseModal = () => {
    setQuickViewProduct(null);
  };

  return (
    <section id="products" className="py-16 sm:py-24 bg-stone-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">Our Fresh Selection</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Handcrafted with care, from our farm to your family.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {products.map((product) => (
            <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart}
                onQuickView={handleQuickView}
            />
          ))}
        </div>
      </div>
      <QuickViewModal 
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={handleCloseModal}
        onAddToCart={onAddToCart}
      />
    </section>
  );
};