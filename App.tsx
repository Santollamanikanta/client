
import React, { useState, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductList } from './components/ProductList';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';
import { TrackOrder } from './components/TrackOrder';
import { DiscountBanner } from './components/DiscountBanner';
import { PRODUCTS } from './constants';
import type { Product, ProductVariant, CartItem } from './types';
import { ShoppingCart } from 'lucide-react';

export type View = 'home' | 'location' | 'contact' | 'checkout' | 'track';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [view, setView] = useState<View>('home');
  const [lastOrder, setLastOrder] = useState<{ id: string, items: CartItem[] } | null>(null);

  const addToCart = useCallback((product: Product, variant: ProductVariant) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.productId === product.id && item.variant.size === variant.size
      );
      if (existingItem) {
        return prevCart.map((item) =>
          item.productId === product.id && item.variant.size === variant.size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { productId: product.id, variant, quantity: 1, name: product.name, teluguName: product.teluguName }];
    });
  }, []);

  const updateQuantity = useCallback((productId: number, variantSize: string, newQuantity: number) => {
    setCart((prevCart) => {
      if (newQuantity <= 0) {
        return prevCart.filter(
          (item) => !(item.productId === productId && item.variant.size === variantSize)
        );
      }
      return prevCart.map((item) =>
        item.productId === productId && item.variant.size === variantSize
          ? { ...item, quantity: newQuantity }
          : item
      );
    });
  }, []);

  const removeFromCart = useCallback((productId: number, variantSize: string) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.productId === productId && item.variant.size === variantSize))
    );
  }, []);

  const clearCart = useCallback((orderId: string) => {
    setLastOrder({ id: orderId, items: [...cart] });
    setCart([]);
    setView('home');
  }, [cart]);

  const goToCheckout = useCallback(() => {
    setIsCartOpen(false);
    setView('checkout');
  }, []);

  const navigate = useCallback((newView: View) => {
    setView(newView);
    window.scrollTo(0, 0);
  }, []);

  const cartItemCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart]);

  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => {
      const product = PRODUCTS.find(p => p.id === item.productId);
      if (product) {
        const variant = product.variants.find(v => v.size === item.variant.size);
        if (variant) {
          return total + variant.price * item.quantity;
        }
      }
      return total;
    }, 0);
  }, [cart]);


  return (
    <div className="min-h-screen bg-stone-50 text-gray-800 font-sans flex flex-col">
      <Header onCartClick={() => setIsCartOpen(true)} cartItemCount={cartItemCount} setView={navigate} />

      <div className="flex-grow">
        {view === 'home' && (
          <main>
            <Hero />
            <DiscountBanner />
            <ProductList products={PRODUCTS} onAddToCart={addToCart} />
          </main>
        )}
        {view === 'location' && <About />}
        {view === 'contact' && <Contact />}
        {view === 'track' && <TrackOrder lastOrder={lastOrder} />}
        {view === 'checkout' && (
          <Checkout cart={cart} total={cartTotal} onBack={() => setView('home')} clearCart={clearCart} />
        )}
      </div>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveFromCart={removeFromCart}
        total={cartTotal}
        onCheckout={goToCheckout}
      />

      {view !== 'checkout' && cart.length > 0 && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-6 right-6 bg-brand-green text-white p-4 rounded-full shadow-lg hover:bg-dark-green focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green transition-transform transform hover:scale-110 z-30"
          aria-label="Open shopping cart"
        >
          <ShoppingCart size={24} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
            {cartItemCount}
          </span>
        </button>
      )}

      <Footer />
    </div>
  );
};

export default App;
