
import React, { useState, useEffect } from 'react';
import { Search, Package, Truck, CheckCircle } from 'lucide-react';
import type { CartItem } from '../types';

interface TrackOrderProps {
  lastOrder: { id: string, items: CartItem[] } | null;
}

type Status = 'Processing' | 'Out for Delivery' | 'Delivered' | 'Not Found';

interface OrderStatus {
    status: Status;
    estimatedDelivery: string;
    items: CartItem[];
}

// Dummy data for demonstration
const dummyOrders: { [key: string]: OrderStatus } = {
  'LMP-12345': {
    status: 'Out for Delivery',
    estimatedDelivery: 'Today, between 4:00 PM - 6:00 PM',
    items: [], // Will be populated by lastOrder
  },
};

const getStatusStep = (status: Status) => {
    switch(status) {
        case 'Processing': return 1;
        case 'Out for Delivery': return 2;
        case 'Delivered': return 3;
        default: return 0;
    }
}

export const TrackOrder: React.FC<TrackOrderProps> = ({ lastOrder }) => {
  const [orderId, setOrderId] = useState('');
  const [orderStatus, setOrderStatus] = useState<OrderStatus | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if(lastOrder) {
        dummyOrders[lastOrder.id] = {
            status: 'Processing',
            estimatedDelivery: 'Tomorrow, between 7:00 AM - 9:00 AM',
            items: lastOrder.items
        };
        setOrderId(lastOrder.id);
        handleTrackOrder(lastOrder.id);
    }
  }, [lastOrder]);

  const handleTrackOrder = (idToTrack: string) => {
    if (!idToTrack) {
        setError('Please enter an Order ID.');
        setOrderStatus(null);
        return;
    }
    setError('');
    
    // Simulate API call
    setTimeout(() => {
        const foundOrder = dummyOrders[idToTrack] || dummyOrders['LMP-12345']; // Fallback for demo
        if (foundOrder) {
            setOrderStatus(foundOrder);
        } else {
            setOrderStatus({ status: 'Not Found', estimatedDelivery: '', items: [] });
        }
    }, 500);
  };
  
  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      handleTrackOrder(orderId);
  }

  const step = orderStatus ? getStatusStep(orderStatus.status) : 0;

  return (
    <main className="py-16 sm:py-24 bg-stone-50 animate-fade-in">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">Track Your Order</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Enter your order ID to see the latest status of your delivery.
          </p>
        </div>
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <form onSubmit={handleSubmit} className="flex items-center gap-4">
                <input
                    type="text"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    placeholder="Enter your Order ID (e.g., LMP-12345)"
                    className="flex-grow w-full border-gray-300 rounded-md shadow-sm p-3 focus:ring-brand-green focus:border-brand-green"
                />
                <button type="submit" className="p-3 rounded-md bg-brand-green text-white hover:bg-dark-green">
                    <Search size={24} />
                </button>
            </form>
            {error && <p className="text-red-500 mt-2">{error}</p>}
        </div>

        {orderStatus && (
            <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md mt-8 animate-fade-in">
                {orderStatus.status === 'Not Found' ? (
                    <p className="text-center text-lg font-semibold">Order not found. Please check the ID and try again.</p>
                ) : (
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Status: <span className="text-brand-green">{orderStatus.status}</span></h2>
                        <p className="text-gray-600 mb-6">Estimated Delivery: <strong>{orderStatus.estimatedDelivery}</strong></p>

                        {/* Progress Bar */}
                        <div className="w-full mb-8">
                            <div className="flex justify-between items-end mb-2">
                                <div className={`text-center w-1/3 ${step >= 1 ? 'text-brand-green' : 'text-gray-400'}`}>
                                    <Package className="mx-auto h-8 w-8 mb-1"/>
                                    <p className="text-sm font-medium">Processing</p>
                                </div>
                                <div className={`text-center w-1/3 ${step >= 2 ? 'text-brand-green' : 'text-gray-400'}`}>
                                    <Truck className="mx-auto h-8 w-8 mb-1"/>
                                    <p className="text-sm font-medium">Out for Delivery</p>
                                </div>
                                <div className={`text-center w-1/3 ${step >= 3 ? 'text-brand-green' : 'text-gray-400'}`}>
                                    <CheckCircle className="mx-auto h-8 w-8 mb-1"/>
                                    <p className="text-sm font-medium">Delivered</p>
                                </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                                <div className="bg-brand-green h-2.5 rounded-full" style={{ width: `${(step / 3) * 100}%`, transition: 'width 0.5s ease-in-out' }}></div>
                            </div>
                        </div>
                        
                        <h3 className="text-xl font-bold text-gray-800 mb-4 border-t pt-6">Items in this order:</h3>
                        <ul className="divide-y divide-gray-200">
                           {orderStatus.items.map((item, index) => (
                               <li key={index} className="py-3 flex justify-between items-center">
                                   <p>{item.name} ({item.variant.size})</p>
                                   <p className="text-gray-600">Qty: {item.quantity}</p>
                               </li>
                           ))}
                           {orderStatus.items.length === 0 && <li className="py-3">No specific items found for this demo order.</li>}
                        </ul>
                    </div>
                )}
            </div>
        )}
      </div>
    </main>
  );
};
