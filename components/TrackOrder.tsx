
import React, { useState } from 'react';
import { Search, MessageCircle, Phone } from 'lucide-react';
import { OWNERS } from '../constants';

interface TrackOrderProps {
    lastOrder: { id: string; items: any[] } | null;
}

export const TrackOrder: React.FC<TrackOrderProps> = ({ lastOrder }) => {
    const [orderId, setOrderId] = useState('');

    const handleContactWhatsApp = (phone: string) => {
        const message = orderId
            ? `Hi, I would like to check the status of my order: ${orderId}`
            : `Hi, I would like to check my order status`;
        const phoneNumber = phone.replace(/\D/g, '');
        window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
            <div className="max-w-2xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Track Your Order</h1>
                    <p className="text-lg text-gray-600">
                        Contact us on WhatsApp with your order ID for real-time updates
                    </p>
                </div>

                {/* Order ID Input */}
                <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                    <label htmlFor="orderId" className="block text-sm font-medium text-gray-700 mb-2">
                        Enter Your Order ID
                    </label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            id="orderId"
                            value={orderId}
                            onChange={(e) => setOrderId(e.target.value)}
                            placeholder="LMP-1234567890"
                            className="flex-1 border border-gray-300 rounded-md shadow-sm p-3 focus:ring-brand-green focus:border-brand-green"
                        />
                    </div>
                    {lastOrder && (
                        <p className="mt-2 text-sm text-gray-500">
                            Your last order ID: <span className="font-medium text-brand-green">{lastOrder.id}</span>
                        </p>
                    )}
                </div>

                {/* Contact Options */}
                <div className="bg-white rounded-lg shadow-md p-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                        <MessageCircle className="mr-2 text-brand-green" size={24} />
                        Contact Us for Order Updates
                    </h2>

                    <div className="space-y-4">
                        {OWNERS.map((owner, index) => (
                            <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-brand-green transition-colors">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-semibold text-gray-900">{owner.name}</p>
                                        <p className="text-sm text-gray-600 flex items-center mt-1">
                                            <Phone size={14} className="mr-1" />
                                            {owner.phone}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => handleContactWhatsApp(owner.phone)}
                                        className="bg-green-500 text-white px-6 py-2 rounded-full hover:bg-green-600 transition-colors flex items-center gap-2 font-medium"
                                    >
                                        <MessageCircle size={18} />
                                        WhatsApp
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <MessageCircle className="h-5 w-5 text-blue-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-blue-700">
                                    <strong>How it works:</strong> Click the WhatsApp button above to instantly connect with us.
                                    We'll provide you with real-time updates on your order status, estimated delivery time, and answer any questions you may have.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Delivery Information */}
                <div className="mt-8 bg-white rounded-lg shadow-md p-8">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Delivery Information</h3>
                    <div className="space-y-3 text-gray-600">
                        <div className="flex items-start">
                            <span className="font-medium text-brand-green mr-2">Morning Slot:</span>
                            <span>6:00 AM - 8:00 AM</span>
                        </div>
                        <div className="flex items-start">
                            <span className="font-medium text-brand-green mr-2">Evening Slot:</span>
                            <span>5:00 PM - 9:00 PM</span>
                        </div>
                        <div className="flex items-start">
                            <span className="font-medium text-brand-green mr-2">Delivery Zones:</span>
                            <span>Jubilee Hills, Banjara Hills, Mehdipatnam, and surrounding areas</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
