import { motion } from 'motion/react';
import { ShoppingBag, Heart, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { cn } from '../lib/utils';

interface ProductCardProps {
  key?: string;
  product: Product;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export default function ProductCard({ 
  product, 
  onAddToCart, 
  onBuyNow, 
  onToggleWishlist,
  isWishlisted 
}: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100"
    >
      {/* Image Container */}
      <div className="aspect-[3/4] overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isFeatured && (
            <span className="bg-white/90 backdrop-blur-sm text-brand-dark text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
              Featured
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-brand-dark text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
              Best Seller
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button 
          onClick={() => onToggleWishlist(product)}
          className={cn(
            "absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all duration-300",
            isWishlisted 
              ? "bg-red-500 text-white" 
              : "bg-white/80 text-brand-dark hover:bg-white"
          )}
        >
          <Heart className={cn("w-4 h-4", isWishlisted && "fill-current")} />
        </button>

        {/* Hover Overlay Actions */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <button 
            onClick={() => onAddToCart(product)}
            className="w-full bg-white text-brand-dark py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 shadow-lg"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="mb-1">
          <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">
            {product.category}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-brand-dark mb-1 group-hover:text-gray-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-xl font-bold text-brand-dark mb-4">
          ${product.price.toFixed(2)}
        </p>
        
        <button 
          onClick={() => onBuyNow(product)}
          className="w-full bg-brand-dark text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
        >
          Buy Now
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
