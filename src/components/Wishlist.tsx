import { motion } from 'motion/react';
import ProductCard from './ProductCard';
import { products } from '../data/products';
import { Product } from '../types';
import { Heart } from 'lucide-react';

interface WishlistProps {
  wishlist: string[];
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onShopNow: () => void;
}

export default function Wishlist({ wishlist, onAddToCart, onBuyNow, onToggleWishlist, onShopNow }: WishlistProps) {
  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  if (wishlistedProducts.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-red-50 p-10 rounded-full mb-8"
        >
          <Heart className="w-16 h-16 text-red-200" />
        </motion.div>
        <h2 className="text-3xl font-bold text-brand-dark mb-4">Your wishlist is empty</h2>
        <p className="text-gray-500 mb-8 text-center max-w-md">
          Save your favorite pieces to your wishlist and they'll appear here.
        </p>
        <button 
          onClick={onShopNow}
          className="bg-brand-dark text-white px-10 py-4 rounded-full font-bold hover:bg-gray-800 transition-all"
        >
          Explore Collection
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-brand-dark mb-10 tracking-tight">My Wishlist</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
        {wishlistedProducts.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={onAddToCart}
            onBuyNow={onBuyNow}
            onToggleWishlist={onToggleWishlist}
            isWishlisted={true}
          />
        ))}
      </div>
    </div>
  );
}
