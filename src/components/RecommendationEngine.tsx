import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI, Type } from '@google/genai';
import { Sparkles, Loader2, Heart, RefreshCcw } from 'lucide-react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Suggestion {
  dress: {
    style: string;
    description: string;
    reason: string;
  };
  makeup: {
    look: string;
    description: string;
    reason: string;
  };
  palette: string[];
}

export default function RecommendationEngine() {
  const [venue, setVenue] = useState('');
  const [vibe, setVibe] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);

  const getRecommendation = async () => {
    if (!venue || !vibe) return;
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are a luxury wedding stylist. Based on the venue "${venue}" and the desired vibe "${vibe}", suggest a wedding dress style and a makeup look. 
        Return the result in JSON format with properties: dress (style, description, reason), makeup (look, description, reason), and palette (array of 3 hex colors).
        Keep descriptions short and elegant. Respond in Korean.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              dress: {
                type: Type.OBJECT,
                properties: {
                  style: { type: Type.STRING },
                  description: { type: Type.STRING },
                  reason: { type: Type.STRING },
                },
                required: ['style', 'description', 'reason']
              },
              makeup: {
                type: Type.OBJECT,
                properties: {
                  look: { type: Type.STRING },
                  description: { type: Type.STRING },
                  reason: { type: Type.STRING },
                },
                required: ['look', 'description', 'reason']
              },
              palette: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ['dress', 'makeup', 'palette']
          }
        }
      });

      const data = JSON.parse(response.text || '{}');
      setSuggestion(data);
    } catch (error) {
      console.error('Error fetching recommendation:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-brand-secondary border border-brand-border p-8 md:p-12 rounded-[40px]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
        <div className="space-y-4">
          <label className="text-[10px] uppercase tracking-[0.3em] font-sans font-bold opacity-40">Wedding Venue</label>
          <select 
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            className="w-full border-b border-brand-border py-4 bg-transparent focus:outline-none focus:border-brand-text transition-colors font-light text-sm italic"
          >
            <option value="">Select your venue</option>
            <option value="luxury-hotel">Luxury Hotel Ballroom</option>
            <option value="garden">Whimsical Garden</option>
            <option value="church">Sacred Cathedral</option>
            <option value="beach">Romantic Coastline</option>
            <option value="modern-studio">Minimalist Studio</option>
          </select>
        </div>
        <div className="space-y-4">
          <label className="text-[10px] uppercase tracking-[0.3em] font-sans font-bold opacity-40">Desired Vibe</label>
          <input 
            type="text" 
            placeholder="e.g. Dreamy lace, sharp modernism..." 
            value={vibe}
            onChange={(e) => setVibe(e.target.value)}
            className="w-full border-b border-brand-border py-4 bg-transparent focus:outline-none focus:border-brand-text transition-colors font-light text-sm italic"
          />
        </div>
      </div>

      <div className="flex justify-center mb-12">
        <button 
          onClick={getRecommendation}
          disabled={loading || !venue || !vibe}
          className="group relative px-12 py-5 bg-brand-olive text-white rounded-full overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-brand-olive/10"
        >
          <div className="relative z-10 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] font-sans font-medium">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {loading ? 'Analyzing Styles...' : 'Reveal My AI Style'}
          </div>
          <div className="absolute inset-0 bg-brand-text translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {suggestion && !loading && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t border-brand-border"
          >
            <div className="space-y-10">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 shrink-0 rounded-full bg-brand-accent outline outline-offset-4 outline-brand-border overflow-hidden p-2">
                  <div className="w-full h-full bg-brand-bg rounded-full flex items-center justify-center">
                    <Heart className="w-4 h-4 text-brand-olive" />
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-sans font-bold opacity-40">Recommended Silhouette</span>
                  <h3 className="text-3xl font-light italic mt-1">{suggestion.dress.style}</h3>
                  <p className="text-xs font-sans opacity-70 mt-3 leading-relaxed tracking-wide italic">"{suggestion.dress.reason}"</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-20 h-20 shrink-0 rounded-full bg-brand-accent overflow-hidden p-2">
                   <div className="w-full h-full bg-brand-bg rounded-full flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-brand-sage" />
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-sans font-bold opacity-40">Recommended Artistry</span>
                  <h3 className="text-3xl font-light italic mt-1">{suggestion.makeup.look}</h3>
                  <p className="text-xs font-sans opacity-70 mt-3 leading-relaxed tracking-wide italic">"{suggestion.makeup.reason}"</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center p-10 bg-brand-accent/30 rounded-[30px] border border-brand-border/50">
              <div className="text-center">
                <span className="text-[10px] uppercase tracking-[0.4em] font-sans font-bold opacity-40 block mb-8">Ethereal Palette</span>
                <div className="flex gap-5">
                  {suggestion.palette.map((color, i) => (
                    <motion.div 
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="w-14 h-14 rounded-full border-4 border-white shadow-xl"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              
              <div className="pt-10 mt-10 border-t border-brand-border w-full text-center">
                <button 
                  onClick={() => setSuggestion(null)}
                  className="flex items-center gap-2 mx-auto text-[10px] uppercase tracking-[0.3em] font-sans font-bold opacity-40 hover:opacity-100 transition-opacity"
                >
                  <RefreshCcw className="w-3 h-3" />
                  Explore Different Moods
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
