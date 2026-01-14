
import React, { useState } from 'react';
import { Send, User, Phone, MessageSquare, LocateFixed } from 'lucide-react';
import { BUSINESS_PHONE } from '../constants';

export const Contact: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
    const [isLocating, setIsLocating] = useState(false);
    const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleGetLocation = () => {
        if (navigator.geolocation) {
            setIsLocating(true);
            navigator.geolocation.getCurrentPosition((position) => {
                const { latitude, longitude } = position.coords;
                const locationText = `My current location is approximately: https://www.google.com/maps?q=${latitude},${longitude}`;
                setFormData(prev => ({ ...prev, message: `${prev.message}\n\n${locationText}`.trim() }));
                setIsLocating(false);
            }, (error: GeolocationPositionError) => {
                console.error("Error getting location:", error.message);
                alert(`Could not get your location: ${error.message}. Please enter it manually if needed.`);
                setIsLocating(false);
            });
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!formData.name || !formData.phone || !formData.message) {
            setFormStatus('error');
            return;
        }

        let whatsappMessage = `*New Inquiry from Website* 📝\n\n`;
        whatsappMessage += `*Name:* ${formData.name}\n`;
        whatsappMessage += `*Phone:* ${formData.phone}\n\n`;
        whatsappMessage += `*Message:*\n${formData.message}`;

        const whatsappUrl = `https://wa.me/${BUSINESS_PHONE.replace('+', '')}?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappUrl, '_blank');
        
        setFormStatus('success');
        setFormData({ name: '', phone: '', message: '' });
    };

    return (
        <main className="py-16 sm:py-24 bg-stone-50 animate-fade-in">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">Get in Touch</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
                        Have a question or a special request? Fill out the form below and we'll get back to you.
                    </p>
                </div>
                <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="bg-white p-8 rounded-lg shadow-md">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="sr-only">Name</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input type="text" name="name" id="name" value={formData.name} onChange={handleInputChange} className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md" placeholder="Your Name" required/>
                                </div>
                            </div>
                            <div>
                                <label htmlFor="phone" className="sr-only">Phone</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Phone className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleInputChange} className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md" placeholder="Your Phone Number" required/>
                                </div>
                            </div>
                            <div>
                                <label htmlFor="message" className="sr-only">Message</label>
                                <div className="relative">
                                     <div className="absolute top-3 left-0 pl-3 flex items-center pointer-events-none">
                                        <MessageSquare className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <textarea name="message" id="message" rows={5} value={formData.message} onChange={handleInputChange} className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md" placeholder="Your Message or Inquiry..." required></textarea>
                                </div>
                            </div>
                             <div>
                                <button type="button" onClick={handleGetLocation} disabled={isLocating} className="w-full flex items-center justify-center text-sm font-medium text-brand-green hover:text-dark-green disabled:opacity-50">
                                    <LocateFixed size={16} className="mr-2"/>
                                    {isLocating ? 'Fetching Location...' : 'Add My Location to Message'}
                                </button>
                            </div>
                            <div>
                                <button type="submit" className="w-full flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-brand-green hover:bg-dark-green">
                                    <Send className="mr-2 h-5 w-5"/> Send via WhatsApp
                                </button>
                            </div>
                        </form>
                        {formStatus === 'success' && <p className="text-green-600 mt-4 text-center">Your message is ready to be sent via WhatsApp!</p>}
                        {formStatus === 'error' && <p className="text-red-600 mt-4 text-center">Please fill out all fields before sending.</p>}
                    </div>
                    <div className="flex flex-col justify-center">
                        <img src="https://picsum.photos/seed/contact/600/800" alt="Dairy farm" className="rounded-lg shadow-md object-cover h-full"/>
                    </div>
                </div>
            </div>
        </main>
    );
};
