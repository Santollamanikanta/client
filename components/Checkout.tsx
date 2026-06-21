
import React, { useState, useMemo } from 'react';
import type { CartItem } from '../types';
import { ChevronLeft, Wallet, LocateFixed, Banknote } from 'lucide-react';
import { BUSINESS_PHONE } from '../constants';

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
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cod'>('upi');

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

    if (paymentMethod === 'cod') {
      processOrder('Cash on Delivery');
      return;
    }

    if (!(window as any).Razorpay) {
      alert("Razorpay is not loaded correctly. Please try refreshing the page or use Cash on Delivery.");
      return;
    }

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_live_T4FaRdp8KF1NH3',
      amount: total * 100,
      currency: "INR",
      name: "London Milk Point",
      description: "Fresh Dairy Products",
      image: "/milk.png",
      handler: function (response: any) {
        processOrder(response.razorpay_payment_id);
      },
      prefill: {
        name: customerInfo.name,
        contact: customerInfo.phone,
      },
      theme: {
        color: "#228B22"
      }
    };
    try {
      const rzp1 = new (window as any).Razorpay(options);
      rzp1.on('payment.failed', function (response: any){
          alert("Payment failed: " + response.error.description);
      });
      rzp1.open();
    } catch(e) {
      console.error(e);
      alert("Failed to initialize Razorpay. Please use Cash on Delivery.");
    }
  };

  const processOrder = (paymentId: string) => {
    const orderId = `LMP-${Date.now()}`;
    let message = `*New Order from London Milk Point Website* 🥛\n\n`;
    message += `*Order ID:* ${orderId}\n\n`;
    message += `*Payment ID:* ${paymentId}\n\n`;
    message += `*Customer Details:*\n`;
    message += `Name: ${customerInfo.name}\n`;
    message += `Phone: ${customerInfo.phone}\n`;
    message += `Address: ${customerInfo.address}\n\n`;
    message += `*Order Summary:*\n`;
    cart.forEach(item => {
      message += `- ${item.name} (${item.variant.size}): ${item.quantity} x ₹${item.variant.price} = ₹${item.quantity * item.variant.price}\n`;
    });
    message += `\n*Grand Total: ₹${total}*\n\n`;
    message += `*Payment Status:* ${paymentId === 'Cash on Delivery' ? 'Cash on Delivery (Unpaid)' : 'Success (Razorpay)'}.\n`;

    const phoneNumber = BUSINESS_PHONE.replace(/\D/g, ''); // Remove all non-digits
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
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
        <ChevronLeft size={20} className="mr-1" /> Back to Products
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
                    <LocateFixed size={16} className="mr-1" /> {isLocating ? 'Fetching...' : 'Use My Location'}
                  </button>
                </div>
                <textarea id="address" name="address" rows={3} value={customerInfo.address} onChange={handleInputChange} className={`mt-1 block w-full border rounded-md shadow-sm p-2 ${errors.address ? 'border-red-500' : 'border-gray-300'}`}></textarea>
                {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
              </div>
            </form>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md mt-8">
            <h2 className="text-2xl font-bold mb-6">2. Payment Method</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`p-4 border rounded-lg flex flex-col items-center justify-center transition-colors ${paymentMethod === 'upi' ? 'border-brand-green bg-green-50 ring-2 ring-brand-green' : 'border-gray-200 hover:border-brand-green'}`}
              >
                <Wallet className="mb-2 text-brand-green" size={24} />
                <span className="font-semibold text-gray-900">Pay via UPI</span>
                <span className="text-xs text-gray-500 text-center mt-1">Razorpay Secure</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 border rounded-lg flex flex-col items-center justify-center transition-colors ${paymentMethod === 'cod' ? 'border-brand-green bg-green-50 ring-2 ring-brand-green' : 'border-gray-200 hover:border-brand-green'}`}
              >
                <Banknote className="mb-2 text-brand-green" size={24} />
                <span className="font-semibold text-gray-900">Cash on Delivery</span>
                <span className="text-xs text-gray-500 text-center mt-1">Pay when you receive</span>
              </button>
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
            disabled={!isFormValid}
            className="mt-8 w-full bg-brand-green text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center text-lg hover:bg-dark-green transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {paymentMethod === 'upi' ? <Wallet size={22} className="mr-2" /> : <Banknote size={22} className="mr-2" />}
            {paymentMethod === 'upi' ? `Pay ₹${total} & Place Order` : 'Place Order (Cash on Delivery)'}
          </button>
        </div>
      </div>
    </div>
  );
};
