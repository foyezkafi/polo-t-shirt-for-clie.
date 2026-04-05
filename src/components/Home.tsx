import { motion } from 'motion/react';
import Hero from './Hero';
import ProductCard from './ProductCard';
import { products } from '../data/products';
import { Product } from '../types';
import { Star, Quote, ArrowRight } from 'lucide-react';

interface HomeProps {
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlist: string[];
  onShopNow: () => void;
}

export default function Home({ onAddToCart, onBuyNow, onToggleWishlist, wishlist, onShopNow }: HomeProps) {
  const featuredProducts = products.filter(p => p.isFeatured);
  const bestSellers = products.filter(p => p.isBestSeller);

  const reviews = [
    {
      name: "James Wilson",
      role: "Business Executive",
      text: "The quality of the pique cotton is exceptional. It holds its shape perfectly even after multiple washes. Truly premium.",
      rating: 5
    },
    {
      name: "Sarah Chen",
      role: "Fashion Stylist",
      text: "I recommend Polo Elite to all my clients. The slim fit cut is modern and flattering without being restrictive.",
      rating: 5
    },
    {
      name: "Marcus Thorne",
      role: "Professional Athlete",
      text: "The performance line is a game changer. Breathable, stylish, and perfect for the golf course or a casual dinner.",
      rating: 5
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      <Hero onShopNow={onShopNow} />

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-brand-dark mb-4 tracking-tight">Featured Collection</h2>
            <p className="text-gray-500 max-w-md">Handpicked styles that define our commitment to excellence.</p>
          </div>
          <button 
            onClick={onShopNow}
            className="hidden md:flex items-center gap-2 text-brand-dark font-bold hover:gap-4 transition-all"
          >
            View All <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {featuredProducts.map((product) => (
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
      </section>

      {/* Special Offer Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative rounded-[3rem] overflow-hidden bg-brand-dark h-[400px] flex items-center"
        >
          <img 
            src="https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=1920" 
            className="absolute inset-0 w-full h-full object-cover opacity-40"
            alt="Special Offer"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10 px-12 md:px-20 max-w-2xl">
            <span className="text-white/60 font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Limited Time Offer</span>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">Get 20% Off Your First Order</h2>
            <p className="text-white/70 text-lg mb-8">Join the Elite club today and experience the difference of premium craftsmanship.</p>
            <button className="bg-white text-brand-dark px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-all">
              Claim Offer
            </button>
          </div>
        </motion.div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-dark mb-4 tracking-tight">Best Sellers</h2>
          <p className="text-gray-500">The pieces our community can't get enough of.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {bestSellers.map((product) => (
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
      </section>

      {/* Reviews Section */}
      <section className="bg-brand-beige py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-dark mb-4 tracking-tight">What Our Clients Say</h2>
            <div className="flex justify-center gap-1">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-brand-dark text-brand-dark" />)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-sm relative"
              >
                <Quote className="absolute top-8 right-8 w-10 h-10 text-brand-beige" />
                <p className="text-lg text-gray-600 mb-8 leading-relaxed italic">"{review.text}"</p>
                <div>
                  <p className="font-bold text-brand-dark">{review.name}</p>
                  <p className="text-sm text-gray-400">{review.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
