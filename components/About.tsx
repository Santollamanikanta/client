import React from 'react';
import { Clock, MapPin, Phone, Bike, Users } from 'lucide-react';
import { OWNERS } from '../constants';

export const About: React.FC = () => {
  const googleMapsUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.243542283891!2d78.4085328153924!3d17.4078794880709!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb96c694c7febf%3A0x921256f9ab3a92da!2sLondon%20Milk%20Point!5e0!3m2!1sen!2sin!4v1620049494344!5m2!1sen!2sin";

  return (
    <main className="py-16 sm:py-24 bg-stone-50 animate-fade-in">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">Our Dairy & Information</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Visit us, learn about our hours, and find out how to place special orders.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <MapPin className="h-7 w-7 text-brand-green mr-3" />
                    Our Location
                </h2>
                <p className="text-gray-600 mb-4">
                    Find us in the heart of Hyderabad, serving fresh dairy products to our community.
                </p>
                <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden border">
                     <iframe
                        src={googleMapsUrl}
                        className="w-full h-full"
                        style={{ border: 0, minHeight: '400px' }}
                        allowFullScreen={false}
                        loading="lazy"
                        title="London Milk Point Location"
                    ></iframe>
                </div>
            </div>

            <div className="space-y-8">
                 <div className="bg-white p-8 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                        <Clock className="h-7 w-7 text-brand-green mr-3" />
                        Business Hours
                    </h2>
                     <p className="text-gray-600 mb-3">
                        We are open every day in two convenient slots for your dairy needs.
                    </p>
                    <div className="text-xl font-semibold text-gray-800 mt-2 space-y-1">
                        <p>Morning: <span className="text-brand-green">6:00 AM - 8:00 AM</span></p>
                        <p>Evening: <span className="text-brand-green">5:00 PM - 9:00 PM</span></p>
                    </div>
                </div>
                 <div className="bg-white p-8 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                        <Bike className="h-7 w-7 text-brand-green mr-3" />
                        Daily Delivery Service
                    </h2>
                    <p className="text-gray-600 mb-3">
                        We deliver freshness to your doorstep across Hyderabad.
                    </p>
                    <div className="text-gray-800 space-y-2">
                        <p><strong>Delivery Zones:</strong> Jubilee Hills, Banjara Hills, Gachibowli, Mehdipatnam, and surrounding areas.</p>
                        <p><strong>Morning Slot:</strong> 6:00 AM - 8:00 AM</p>
                        <p><strong>Evening Slot:</strong> 5:00 PM - 7:00 PM</p>
                        <p className="text-sm text-gray-500 mt-2">Contact us for deliveries outside these zones.</p>
                    </div>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                        <Users className="h-7 w-7 text-brand-green mr-3" />
                        Owners & Bulk Orders
                    </h2>
                    <p className="text-gray-600 mb-4">
                        For bulk orders of Paneer, Khova, or any other products, please contact us directly. We are happy to cater to your needs for events and daily requirements.
                    </p>
                     <div className="space-y-2">
                        {OWNERS.map(owner => (
                            <div key={owner.name} className="flex items-center">
                                <Phone className="h-5 w-5 text-gray-500 mr-3" />
                                <div className="text-lg">
                                    <span className="font-semibold">{owner.name}:</span>
                                    <a href={`tel:${owner.phone.replace(/\s/g, '')}`} className="ml-2 text-brand-green hover:text-dark-green">{owner.phone}</a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </main>
  );
};