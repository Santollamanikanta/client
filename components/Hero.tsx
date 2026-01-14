
import React from 'react';

export const Hero: React.FC = () => {
    return (
        <section className="relative bg-white overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/hero-bg.png')" }}>
                <div className="absolute inset-0 bg-black opacity-40"></div>
            </div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col items-center text-center relative z-10">
                <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight animate-fade-in">
                    Freshness Delivered, <span className="text-brand-green">Daily.</span>
                </h1>
                <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-white animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    Experience the taste of purity with our range of farm-fresh dairy products, brought straight to your doorstep.
                </p>
                <div className="mt-10 animate-slide-up" style={{ animationDelay: '0.4s' }}>
                    <button
                        onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                        className="bg-brand-green text-white font-bold py-4 px-10 rounded-full text-lg hover:bg-dark-green transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                        Explore Our Products
                    </button>
                </div>
            </div>
        </section>
    );
};
