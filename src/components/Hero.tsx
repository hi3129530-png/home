import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with an elegant placeholder */}
      <div className="absolute inset-0 z-0 p-6 md:p-12">
        <div className="relative h-full w-full rounded-t-[200px] md:rounded-t-[300px] overflow-hidden bg-brand-accent shadow-inner">
          <img 
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop" 
            alt="Elegant Wedding Setting" 
            className="w-full h-full object-cover mix-blend-multiply opacity-40 scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-accent/20" />
        </div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mt-12 md:mt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="space-y-8"
        >
          <span className="text-brand-text/60 text-[10px] uppercase tracking-[0.4em] font-sans font-medium block">
            2024 Collection
          </span>
          <h2 className="text-5xl md:text-8xl font-light leading-tight italic">
            The Poetry of <br /> Silk &#38; Lace
          </h2>
          <p className="text-brand-text/80 text-sm md:text-base font-sans italic tracking-wide max-w-md mx-auto leading-relaxed">
            Discover our curated selection of silhouettes designed to celebrate the modern romantic.
          </p>
          
          <div className="pt-8">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-brand-olive text-white rounded-full text-xs uppercase tracking-[0.2em] font-sans font-medium hover:bg-brand-olive/90 transition-colors shadow-lg shadow-brand-olive/20"
            >
              Book Your Styling Session
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/50 text-[10px] uppercase tracking-[0.4em]"
      >
        Scroll to discover
      </motion.div>
    </section>
  );
}
