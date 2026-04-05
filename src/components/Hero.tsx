import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
}

export default function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="relative h-[90vh] flex items-center overflow-hidden bg-brand-beige">
      {/* Background Image with Parallax effect simulation */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=1920" 
          alt="Hero Banner"
          className="w-full h-full object-cover object-center opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-beige/90 via-brand-beige/40 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block text-sm font-bold tracking-[0.3em] uppercase text-gray-500 mb-4"
          >
            New Collection 2026
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-6xl md:text-8xl font-bold tracking-tighter text-brand-dark mb-6 leading-[0.9]"
          >
            THE ART OF <br />
            <span className="text-gray-400 italic font-light">PERFECT</span> POLO
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed"
          >
            Discover our premium pique cotton collection. Engineered for comfort, designed for the modern gentleman. Elevate your everyday style.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <button 
              onClick={onShopNow}
              className="bg-brand-dark text-white px-10 py-5 rounded-full font-bold text-lg flex items-center gap-3 hover:bg-gray-800 transition-all hover:gap-5 group shadow-2xl"
            >
              Shop Now
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-white text-brand-dark px-10 py-5 rounded-full font-bold text-lg border border-gray-200 hover:bg-gray-50 transition-all shadow-sm">
              View Lookbook
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[10%] top-[20%] hidden lg:block"
      >
        <div className="bg-white/30 backdrop-blur-xl p-6 rounded-2xl border border-white/50 shadow-2xl">
          <p className="text-brand-dark font-bold text-xl">100% Pique Cotton</p>
          <p className="text-gray-500 text-sm">Premium Quality Guaranteed</p>
        </div>
      </motion.div>
    </section>
  );
}
