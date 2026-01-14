
import React, { useState, useMemo } from 'react';
import type { CartItem } from '../types';
import { ChevronLeft, Wallet, Info, LocateFixed } from 'lucide-react';
import { BUSINESS_PHONE, UPI_ID } from '../constants';
import { QR_CODE_IMAGE } from '../assets';

interface CheckoutProps {
  cart: CartItem[];
  total: number;
  onBack: () => void;
  clearCart: (orderId: string) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ cart, total, onBack, clearCart }) => {
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
  });
  const [errors, setErrors] = useState({ name: '', phone: '', address: '' });
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

  const validate = () => {
    const newErrors = { name: '', phone: '', address: '' };
    let isValid = true;
    if (!customerInfo.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }
    if (!customerInfo.phone.match(/^[6-9]\d{9}$/)) {
      newErrors.phone = 'Enter a valid 10-digit phone number';
      isValid = false;
    }
    if (customerInfo.address.trim().length < 10) {
      newErrors.address = 'Address must be at least 10 characters long';
      isValid = false;
    }
    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCustomerInfo({ ...customerInfo, [name]: value });
  };
  
  const handleGetLocation = () => {
    if (navigator.geolocation) {
      setIsLocating(true);
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        // Simple placeholder, a real app would use a reverse geocoding API
        setCustomerInfo(prev => ({ ...prev, address: `Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)} - Please add building/house details.` }));
        setIsLocating(false);
      }, (error: GeolocationPositionError) => {
        console.error("Error getting location:", error.message);
        alert(`Could not get your location: ${error.message}. Please enter it manually.`);
        setIsLocating(false);
      });
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const isFormValid = useMemo(() => {
    return customerInfo.name.trim() && customerInfo.phone.match(/^[6-9]\d{9}$/) && customerInfo.address.trim().length >= 10;
  }, [customerInfo]);

  const handlePlaceOrder = () => {
    if (!validate()) return;
    
    const orderId = `LMP-${Date.now()}`;
    let message = `*New Order from London Milk Point Website* 🥛\n\n`;
    message += `*Order ID:* ${orderId}\n\n`;
    message += `*Customer Details:*\n`;
    message += `Name: ${customerInfo.name}\n`;
    message += `Phone: ${customerInfo.phone}\n`;
    message += `Address: ${customerInfo.address}\n\n`;
    message += `*Order Summary:*\n`;
    cart.forEach(item => {
        message += `- ${item.name} (${item.variant.size}): ${item.quantity} x ₹${item.variant.price} = ₹${item.quantity * item.variant.price}\n`;
    });
    message += `\n*Grand Total: ₹${total}*\n\n`;
    message += `*Payment Status:* Confirmed by customer.\n`;
    
    const whatsappUrl = `https://wa.me/${BUSINESS_PHONE.replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setOrderPlaced(true);
    setTimeout(() => {
      clearCart(orderId);
    }, 3000)
  };

  if (orderPlaced) {
    return (
        <div className="container mx-auto px-4 py-16 text-center animate-fade-in">
            <h2 className="text-3xl font-bold text-brand-green">Thank You!</h2>
            <p className="mt-4 text-lg text-gray-700">Your order has been formatted for WhatsApp. Please send the message to confirm.</p>
            <p className="mt-2 text-gray-500">You will be redirected to the homepage shortly.</p>
            <button onClick={() => { onBack(); }} className="mt-8 bg-brand-green text-white font-bold py-3 px-8 rounded-full hover:bg-dark-green transition-colors">
                Back to Shopping
            </button>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <button onClick={onBack} className="flex items-center text-brand-green font-medium mb-8 hover:text-dark-green">
        <ChevronLeft size={20} className="mr-1"/> Back to Products
      </button>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Side: Form and Payment */}
        <div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6">1. Delivery Information</h2>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" id="name" name="name" value={customerInfo.name} onChange={handleInputChange} className={`mt-1 block w-full border rounded-md shadow-sm p-2 ${errors.name ? 'border-red-500' : 'border-gray-300'}`} />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                <input type="tel" id="phone" name="phone" value={customerInfo.phone} onChange={handleInputChange} className={`mt-1 block w-full border rounded-md shadow-sm p-2 ${errors.phone ? 'border-red-500' : 'border-gray-300'}`} />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
              <div>
                <div className="flex justify-between items-center">
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700">Delivery Address</label>
                  <button type="button" onClick={handleGetLocation} disabled={isLocating} className="text-sm text-brand-green hover:text-dark-green flex items-center disabled:opacity-50">
                    <LocateFixed size={16} className="mr-1"/> {isLocating ? 'Fetching...' : 'Use My Location'}
                  </button>
                </div>
                <textarea id="address" name="address" rows={3} value={customerInfo.address} onChange={handleInputChange} className={`mt-1 block w-full border rounded-md shadow-sm p-2 ${errors.address ? 'border-red-500' : 'border-gray-300'}`}></textarea>
                {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
              </div>
            </form>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md mt-8">
            <h2 className="text-2xl font-bold mb-6">2. Payment</h2>
            <p className="text-gray-600 mb-4 text-center">Please scan the QR code with any UPI app to pay <strong className="text-gray-800">₹{total}</strong>.</p>
            <div className="flex flex-col items-center">
                <div className="p-1 rounded-lg inline-block">
                    <img src={QR_CODE_IMAGE} alt="UPI QR Code for Chaplamadugu Pavankumar" className="w-64 h-auto mx-auto rounded-md"/>
                </div>
                <p className="mt-2 text-lg font-semibold text-gray-800">Chaplamadugu Pavankumar</p>
                <p className="mt-1 text-sm text-gray-600">UPI ID: {UPI_ID}</p>
            </div>
            <div className="mt-6 bg-blue-50 border-l-4 border-blue-400 p-4 rounded-md">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <Info className="h-5 w-5 text-blue-400" aria-hidden="true" />
                    </div>
                    <div className="ml-3">
                        <p className="text-sm text-blue-700">
                           After payment, please confirm below before placing the order via WhatsApp.
                        </p>
                    </div>
                </div>
            </div>
            <div className="mt-6 flex items-start">
              <div className="flex items-center h-5">
                <input id="payment-confirmation" name="payment-confirmation" type="checkbox" checked={paymentConfirmed} onChange={() => setPaymentConfirmed(!paymentConfirmed)} className="focus:ring-brand-green h-4 w-4 text-brand-green border-gray-300 rounded"/>
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="payment-confirmation" className="font-medium text-gray-700">I have completed the payment of ₹{total}.</label>
              </div>
            </div>
          </div>
        </div>
        {/* Right Side: Order Summary */}
        <div className="bg-white p-8 rounded-lg shadow-md h-fit sticky top-28">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
          <ul className="divide-y divide-gray-200">
            {cart.map(item => (
                <li key={`${item.productId}-${item.variant.size}`} className="py-4 flex justify-between items-center">
                    <div>
                        <p className="font-medium">{item.name} <span className="text-gray-500">({item.variant.size})</span></p>
                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium">₹{item.variant.price * item.quantity}</p>
                </li>
            ))}
          </ul>
          <div className="border-t mt-4 pt-4">
            <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>₹{total}</span>
            </div>
          </div>
          <button 
            onClick={handlePlaceOrder}
            disabled={!isFormValid || !paymentConfirmed}
            className="mt-8 w-full bg-brand-green text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center text-lg hover:bg-dark-green transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <Wallet size={22} className="mr-2"/> Place Order via WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};
