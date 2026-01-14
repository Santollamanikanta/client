
import React from 'react';
import type { CartItem } from '../types';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../constants';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: number, variantSize: string, newQuantity: number) => void;
  onRemoveFromCart: (productId: number, variantSize: string) => void;
  total: number;
  onCheckout: () => void;
}

export const Cart: React.FC<CartProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveFromCart,
  total,
  onCheckout,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 animate-fade-in" onClick={onClose}>
      <div
        className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-xl flex flex-col animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900">Shopping Cart</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 text-gray-500">
            <X size={24} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
              <ShoppingBag size={48} className="mb-4" />
              <p className="text-lg">Your cart is empty.</p>
              <p>Add some fresh products to get started!</p>
            </div>
          ) : (
            <ul role="list" className="divide-y divide-gray-200">
              {cartItems.map((item) => {
                const product = PRODUCTS.find(p => p.id === item.productId);
                return (
                  <li key={`${item.productId}-${item.variant.size}`} className="py-6 flex">
                    <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden">
                      <img src={product?.imageUrl || '/milk.png'} alt={item.name} className="w-full h-full object-center object-cover" />
                    </div>
                    <div className="ml-4 flex-1 flex flex-col">
                      <div>
                        <div className="flex justify-between text-base font-medium text-gray-900">
                          <h3>{item.name} <span className="text-gray-500">({item.teluguName})</span></h3>
                          <p className="ml-4">₹{item.variant.price * item.quantity}</p>
                        </div>
                        <p className="mt-1 text-sm text-gray-500">{item.variant.size}</p>
                      </div>
                      <div className="flex-1 flex items-end justify-between text-sm">
                        <div className="flex items-center border border-gray-300 rounded-md">
                          <button onClick={() => onUpdateQuantity(item.productId, item.variant.size, item.quantity - 1)} className="p-2 text-gray-500 hover:text-gray-800"><Minus size={16} /></button>
                          <span className="px-3">{item.quantity}</span>
                          <button onClick={() => onUpdateQuantity(item.productId, item.variant.size, item.quantity + 1)} className="p-2 text-gray-500 hover:text-gray-800"><Plus size={16} /></button>
                        </div>
                        <div className="flex">
                          <button type="button" onClick={() => onRemoveFromCart(item.productId, item.variant.size)} className="font-medium text-red-600 hover:text-red-800 flex items-center">
                            <Trash2 size={16} className="mr-1" /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <footer className="border-t border-gray-200 py-6 px-6">
            <div className="flex justify-between text-lg font-bold text-gray-900">
              <p>Subtotal</p>
              <p>₹{total}</p>
            </div>
            <p className="mt-1 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
            <div className="mt-6">
              <button
                onClick={onCheckout}
                className="w-full flex items-center justify-center rounded-md border border-transparent bg-brand-green px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-dark-green"
              >
                Proceed to Checkout
              </button>
            </div>
          </footer>
        )}
      </div>
    </div>
  );
};
