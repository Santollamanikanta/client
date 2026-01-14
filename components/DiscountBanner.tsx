
import React from 'react';
import { Gift, TrendingDown, Calendar, Star } from 'lucide-react';

export const DiscountBanner: React.FC = () => {
    return (
        <section className="py-12 bg-gradient-to-r from-green-50 to-blue-50 animate-fade-in">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    {/* Main Heading */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center p-2 bg-brand-green rounded-full mb-4">
                            <Gift className="text-white" size={32} />
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                            Daily Order Rewards! 🎉
                        </h2>
                        <p className="text-lg text-gray-600">
                            Subscribe to daily delivery and save big on fresh dairy products
                        </p>
                    </div>

                    {/* Discount Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* First Order */}
                        <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-200 hover:border-brand-green transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1">
                            <div className="flex items-center justify-between mb-4">
                                <Star className="text-yellow-500" size={32} />
                                <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full">
                                    NEW CUSTOMER
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">First Order</h3>
                            <p className="text-gray-600 text-sm mb-4">
                                Welcome bonus for new customers
                            </p>
                            <div className="text-4xl font-bold text-brand-green mb-2">
                                15% OFF
                            </div>
                            <p className="text-xs text-gray-500">On your first purchase</p>
                        </div>

                        {/* Daily Subscription */}
                        <div className="bg-gradient-to-br from-brand-green to-dark-green rounded-xl shadow-lg p-6 border-2 border-brand-green transform scale-105 relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-yellow-400 text-xs font-bold px-3 py-1 rounded-bl-lg">
                                POPULAR
                            </div>
                            <div className="flex items-center justify-between mb-4">
                                <Calendar className="text-white" size={32} />
                                <span className="bg-white text-brand-green text-xs font-semibold px-3 py-1 rounded-full">
                                    DAILY DELIVERY
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Daily Orders</h3>
                            <p className="text-green-100 text-sm mb-4">
                                Subscribe for daily fresh delivery
                            </p>
                            <div className="text-4xl font-bold text-white mb-2">
                                20% OFF
                            </div>
                            <p className="text-xs text-green-100">Every day on all products</p>
                        </div>

                        {/* Bulk Orders */}
                        <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-200 hover:border-brand-green transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1">
                            <div className="flex items-center justify-between mb-4">
                                <TrendingDown className="text-blue-500" size={32} />
                                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                                    BEST VALUE
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Bulk Orders</h3>
                            <p className="text-gray-600 text-sm mb-4">
                                Large quantities for families
                            </p>
                            <div className="text-4xl font-bold text-blue-600 mb-2">
                                30% OFF
                            </div>
                            <p className="text-xs text-gray-500">On orders above ₹500</p>
                        </div>
                    </div>

                    {/* Call to Action */}
                    <div className="mt-8 text-center bg-white rounded-lg shadow-md p-6">
                        <p className="text-gray-700 mb-4">
                            <strong>How to get your discount:</strong> Add products to cart, proceed to checkout,
                            and mention your preferred discount plan when placing your WhatsApp order!
                        </p>
                        <button
                            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                            className="bg-brand-green text-white font-bold py-3 px-8 rounded-full hover:bg-dark-green transition-all duration-300 transform hover:scale-105 shadow-lg"
                        >
                            Start Shopping & Save Now!
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};
