
import React from 'react';
import { ShoppingCart, Milk } from 'lucide-react';
import type { View } from '../App';

interface HeaderProps {
  onCartClick: () => void;
  cartItemCount: number;
  setView: (view: View) => void;
}

export const Header: React.FC<HeaderProps> = ({ onCartClick, cartItemCount, setView }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
             <Milk className="h-8 w-8 text-brand-green" />
            <button onClick={() => setView('home')} className="text-2xl font-bold text-gray-800 hover:text-dark-green transition-colors">
              London Milk Point
            </button>
          </div>
          <nav className="hidden md:flex space-x-8">
            <button onClick={() => setView('home')} className="text-gray-600 hover:text-brand-green transition-colors font-medium">Products</button>
            <button onClick={() => setView('location')} className="text-gray-600 hover:text-brand-green transition-colors font-medium">Location & Info</button>
            <button onClick={() => setView('track')} className="text-gray-600 hover:text-brand-green transition-colors font-medium">Track Order</button>
            <button onClick={() => setView('contact')} className="text-gray-600 hover:text-brand-green transition-colors font-medium">Contact</button>
          </nav>
          <div className="flex items-center">
            <button
              onClick={onCartClick}
              className="relative p-2 rounded-full text-gray-600 hover:bg-gray-100 hover:text-brand-green focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green"
              aria-label="Open shopping cart"
            >
              <ShoppingCart size={24} />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
