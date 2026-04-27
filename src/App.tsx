/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Menu, X, ChevronRight, Droplets, Scissors, MapPin } from 'lucide-react';
import Hero from './components/Hero';
import Navigation from './components/Navigation';
import RecommendationEngine from './components/RecommendationEngine';
import GallerySection from './components/GallerySection';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-serif selection:bg-brand-accent">
      <Navigation isScrolled={isScrolled} />
      
      <main>
        <Hero />
        
        <section id="recommendations" className="py-24 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-xs uppercase tracking-[0.4em] font-sans font-medium opacity-60"
            >
              Curated for You
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-light mt-4 italic"
            >
              AI Styling Assistant
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 max-w-2xl mx-auto font-sans text-sm tracking-wide leading-relaxed opacity-80 italic"
            >
              당신의 웨딩 베뉴와 분위기를 알려주세요. 
              에버애프터의 AI 스타일리스트가 완벽한 드레스와 메이크업 조합을 제안합니다.
            </motion.p>
          </div>
          
          <RecommendationEngine />
        </section>

        <section id="trends" className="py-24 bg-brand-secondary/50">
          <GallerySection />
        </section>

        <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-6">
              <div className="w-12 h-12 bg-brand-accent rounded-full flex items-center justify-center text-brand-olive">
                <Scissors className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-light italic">Custom Tailoring</h3>
              <p className="text-sm font-sans opacity-70 leading-relaxed">
                모든 체형과 스타일에 맞춘 프리미엄 드레스 피팅 서비스를 제공합니다.
              </p>
            </div>
            <div className="space-y-6">
              <div className="w-12 h-12 bg-brand-accent rounded-full flex items-center justify-center text-brand-sage">
                <Droplets className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-light italic">Pro Makeup Artistry</h3>
              <p className="text-sm font-sans opacity-70 leading-relaxed">
                각자의 고유한 아름다움을 살리는 전문가의 터치로 빛나는 하루를 선사합니다.
              </p>
            </div>
            <div className="space-y-6">
              <div className="w-12 h-12 bg-brand-accent rounded-full flex items-center justify-center text-brand-olive">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-light italic">Venue Matching</h3>
              <p className="text-sm font-sans opacity-70 leading-relaxed">
                선택하신 스타일에 가장 어울리는 프리미엄 웨딩홀과 연계하여 드립니다.
              </p>
            </div>
          </div>
        </section>

        {/* Sage-colored Call to Action Segment */}
        <section className="max-w-7xl mx-auto px-6 mb-24">
          <div className="h-32 bg-brand-sage rounded-full flex items-center justify-between px-12 text-white shadow-lg shadow-brand-sage/20">
            <span className="text-lg italic font-light tracking-wide">Ready for your personalized curated list?</span>
            <motion.button 
              whileHover={{ x: 5 }}
              className="flex items-center gap-2 text-sm uppercase tracking-widest font-sans"
            >
              Get Started <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </section>
      </main>

      <footer className="py-16 px-6 border-t border-brand-border bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-light tracking-[0.2em] uppercase">EverAfter</h2>
            <p className="text-[10px] opacity-40 mt-2 tracking-[0.5em] uppercase font-sans">Est. 2024 • Seoul • Paris</p>
          </div>
          <div className="flex gap-8 text-[11px] font-sans uppercase tracking-widest opacity-60">
            <a href="#" className="hover:opacity-100 transition-opacity">Privacy</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Contact</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
          </div>
          <p className="text-[10px] font-sans opacity-30">© 2024 EverAfter Wedding. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
