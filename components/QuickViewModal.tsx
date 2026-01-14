import React, { useState, useEffect } from 'react';
import type { Product, ProductVariant } from '../types';
import { X, ShoppingCart } from 'lucide-react';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, isOpen, onClose, onAddToCart }) => {
  if (!isOpen || !product) return null;

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);
  const [isAdded, setIsAdded] = useState(false);

  // Reset variant when product changes
  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0]);
    }
  }, [product]);

  const handleAddToCart = () => {
    onAddToCart(product, selectedVariant);
    setIsAdded(true);
    setTimeout(() => {
        setIsAdded(false);
        onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div
        className="relative bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-1 rounded-full text-gray-500 hover:bg-gray-100 z-10">
          <X size={24} />
        </button>
        
        <div className="w-full md:w-1/2">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-64 md:h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
          />
        </div>

        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{product.name}</h2>
            <p className="text-xl text-gray-500 mb-4">{product.teluguName}</p>
            <p className="text-gray-600 mb-6">{product.description}</p>
            
            <div className="mb-6">
              <label htmlFor={`modal-variant-${product.id}`} className="block text-sm font-medium text-gray-700 mb-2">
                Select size
              </label>
              <select
                id={`modal-variant-${product.id}`}
                value={selectedVariant.size}
                onChange={(e) => {
                  const newVariant = product.variants.find(v => v.size === e.target.value);
                  if (newVariant) setSelectedVariant(newVariant);
                }}
                className="w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-green focus:border-brand-green p-2"
              >
                {product.variants.map((variant) => (
                  <option key={variant.size} value={variant.size}>
                    {variant.size}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-between items-center">
              <p className="text-3xl font-bold text-gray-900">
                ₹{selectedVariant.price}
              </p>
              <button
                onClick={handleAddToCart}
                className={`flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white transition-colors duration-300 ${
                  isAdded 
                    ? 'bg-green-500' 
                    : 'bg-brand-green hover:bg-dark-green focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green'
                }`}
              >
                {isAdded ? 'Added!' : <><ShoppingCart size={20} className="mr-2"/> Add to Cart</>}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
