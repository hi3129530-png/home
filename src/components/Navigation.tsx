import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';

export default function Navigation({ isScrolled }: { isScrolled: boolean }) {
  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-6 ${
      isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex-1 hidden md:flex gap-10 text-[10px] uppercase tracking-[0.2em] font-sans font-medium opacity-70">
          <a href="#recommendations" className="hover:opacity-100 transition-opacity">Collections</a>
          <a href="#trends" className="hover:opacity-100 transition-opacity">Artistry</a>
        </div>
        
        <div className="text-center group cursor-pointer">
          <h1 className="text-xl md:text-2xl font-light tracking-[0.2em] uppercase transition-all group-hover:scale-105">
            EverAfter
          </h1>
        </div>

        <div className="flex-1 flex justify-end gap-10 text-[10px] uppercase tracking-[0.2em] font-sans font-medium opacity-70">
          <a href="#services" className="hidden md:block hover:opacity-100 transition-opacity">Journal</a>
          <button className="flex items-center gap-2 hover:opacity-100 transition-opacity">
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Concierge</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
