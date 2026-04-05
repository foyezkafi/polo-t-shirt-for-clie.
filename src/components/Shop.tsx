import { useState } from 'react';
import { motion } from 'motion/react';
import ProductCard from './ProductCard';
import { products } from '../data/products';
import { Product } from '../types';
import { cn } from '../lib/utils';

interface ShopProps {
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlist: string[];
}

export default function Shop({ onAddToCart, onBuyNow, onToggleWishlist, wishlist }: ShopProps) {
  const categories = ['All', 'Classic', 'Essential', 'Performance', 'Slim Fit', 'Premium'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
        <div>
          <h1 className="text-5xl font-bold text-brand-dark mb-4 tracking-tight">The Shop</h1>
          <p className="text-gray-500">Explore our full range of masterfully crafted polo shirts.</p>
        </div>
        
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-bold transition-all border",
                activeCategory === cat 
                  ? "bg-brand-dark text-white border-brand-dark shadow-lg" 
                  : "bg-white text-gray-500 border-gray-200 hover:border-brand-dark hover:text-brand-dark"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
        {filteredProducts.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={onAddToCart}
            onBuyNow={onBuyNow}
            onToggleWishlist={onToggleWishlist}
            isWishlisted={wishlist.includes(product.id)}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-xl text-gray-400">No products found in this category.</p>
        </div>
      )}
    </div>
  );
}
