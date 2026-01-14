import React, { useState } from 'react';
import type { Product, ProductVariant } from '../types';
import { ShoppingCart, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onQuickView }) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product, selectedVariant);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="group relative flex flex-col bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
      <div className="relative aspect-w-1 aspect-h-1 w-full overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-center object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
             <button
                onClick={() => onQuickView(product)}
                className="flex items-center justify-center px-4 py-2 bg-white text-gray-800 rounded-md shadow-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-90 group-hover:scale-100"
            >
                <Eye size={16} className="mr-2"/> Quick View
            </button>
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900">{product.name}</h3>
        <p className="text-md text-gray-500">{product.teluguName}</p>
        <p className="mt-2 text-sm text-gray-600 flex-grow">{product.description}</p>
        
        <div className="mt-4">
          <label htmlFor={`variant-${product.id}`} className="sr-only">
            Select size
          </label>
          <select
            id={`variant-${product.id}`}
            value={selectedVariant.size}
            onChange={(e) => {
              const newVariant = product.variants.find(v => v.size === e.target.value);
              if (newVariant) setSelectedVariant(newVariant);
            }}
            className="w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-green focus:border-brand-green"
          >
            {product.variants.map((variant) => (
              <option key={variant.size} value={variant.size}>
                {variant.size}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 flex justify-between items-center">
          <p className="text-xl font-semibold text-gray-900">
            ₹{selectedVariant.price}
          </p>
          <button
            onClick={handleAddToCart}
            className={`flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white transition-colors duration-300 ${
              isAdded 
                ? 'bg-green-500' 
                : 'bg-brand-green hover:bg-dark-green focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green'
            }`}
          >
            {isAdded ? 'Added!' : <><ShoppingCart size={16} className="mr-2"/> Add to Cart</>}
          </button>
        </div>
      </div>
    </div>
  );
};