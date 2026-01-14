
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} London Milk Point. All rights reserved.</p>
          <p className="mt-1">Freshness and Quality, Delivered with Love.</p>
        </div>
      </div>
    </footer>
  );
};
