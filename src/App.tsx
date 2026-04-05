import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import Shop from './components/Shop';
import Cart from './components/Cart';
import Contact from './components/Contact';
import Wishlist from './components/Wishlist';
import { Page, Product, CartItem } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [showToast, setShowToast] = useState<string | null>(null);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    triggerToast(`Added ${product.name} to cart`);
  };

  const handleBuyNow = (product: Product) => {
    handleAddToCart(product);
    setCurrentPage('cart');
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlist(prev => {
      if (prev.includes(product.id)) {
        triggerToast(`Removed ${product.name} from wishlist`);
        return prev.filter(id => id !== product.id);
      }
      triggerToast(`Added ${product.name} to wishlist`);
      return [...prev, product.id];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const triggerToast = (message: string) => {
    setShowToast(message);
    setTimeout(() => setShowToast(null), 3000);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            onAddToCart={handleAddToCart} 
            onBuyNow={handleBuyNow} 
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
            onShopNow={() => setCurrentPage('shop')}
          />
        );
      case 'shop':
        return (
          <Shop 
            onAddToCart={handleAddToCart} 
            onBuyNow={handleBuyNow} 
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
          />
        );
      case 'cart':
        return (
          <Cart 
            items={cart} 
            onUpdateQuantity={handleUpdateQuantity} 
            onRemove={handleRemoveFromCart}
            onShopNow={() => setCurrentPage('shop')}
          />
        );
      case 'contact':
        return <Contact />;
      case 'wishlist':
        return (
          <Wishlist 
            wishlist={wishlist}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onToggleWishlist={handleToggleWishlist}
            onShopNow={() => setCurrentPage('shop')}
          />
        );
      default:
        return <Home onAddToCart={handleAddToCart} onBuyNow={handleBuyNow} onToggleWishlist={handleToggleWishlist} wishlist={wishlist} onShopNow={() => setCurrentPage('shop')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={wishlist.length}
      />
      
      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-10 left-1/2 z-[100] bg-brand-dark text-white px-8 py-4 rounded-2xl shadow-2xl font-bold text-sm"
          >
            {showToast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

