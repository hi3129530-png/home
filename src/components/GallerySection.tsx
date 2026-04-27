import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

const TRENDS = [
  {
    category: 'Minimalist',
    image: 'https://images.unsplash.com/photo-1594553813410-67189196b054?q=80&w=1974&auto=format&fit=crop',
    title: 'Pure Elegance',
    description: 'Clean silhouettes and architectural lines.'
  },
  {
    category: 'Makeup',
    image: 'https://images.unsplash.com/photo-1481325548572-351edca9bad5?q=80&w=1903&auto=format&fit=crop',
    title: 'Glass Skin Glow',
    description: 'Radiant, translucent bridal beauty trends.'
  },
  {
    category: 'Couture',
    image: 'https://images.unsplash.com/photo-1546193430-c2d207739ed7?q=80&w=1968&auto=format&fit=crop',
    title: 'Grand Ballgowns',
    description: 'Classic volume meeting modern textures.'
  },
  {
    category: 'Studio',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1974&auto=format&fit=crop',
    title: 'Modern Romantic',
    description: 'Soft fabrics with structural confidence.'
  }
];

export default function GallerySection() {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="md:max-w-xl">
          <span className="text-[10px] uppercase tracking-[0.4em] text-brand-text/60 font-sans font-bold">Inspiration Gallery</span>
          <h2 className="text-4xl md:text-5xl font-light mt-4 italic leading-tight">Seasonal Collections &#38; Trends</h2>
        </div>
        <button className="text-[10px] uppercase tracking-[0.3em] font-sans font-bold opacity-40 border-b border-brand-text/20 pb-1 hover:opacity-100 transition-opacity">
          View All Collections
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {TRENDS.map((trend, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-brand-accent shadow-inner">
              <img 
                src={trend.image} 
                alt={trend.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 mix-blend-multiply opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-olive/0 group-hover:bg-brand-olive/10 transition-colors duration-500" />
              <button className="absolute top-8 right-8 p-3 bg-white/80 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white text-brand-olive">
                <Heart className="w-4 h-4" />
              </button>
            </div>
            
            <div className="mt-8 text-center space-y-3">
              <span className="text-[9px] uppercase tracking-[0.4em] text-brand-text/40 font-sans font-bold">
                {trend.category}
              </span>
              <h3 className="text-xl font-light italic">{trend.title}</h3>
              <p className="text-[11px] text-brand-text/70 font-sans uppercase tracking-widest leading-relaxed">{trend.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
