
import React, { useState } from 'react';
import { Sparkles, X, Send, Loader2 } from 'lucide-react';
import { getStylingAdvice, generateOutfitInspiration } from '../services/geminiService';

interface AIStylistProps {
  onClose: () => void;
}

const AIStylist: React.FC<AIStylistProps> = ({ onClose }) => {
  const [occasion, setOccasion] = useState('');
  const [preference, setPreference] = useState('');
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(null);
  const [inspirationImg, setInspirationImg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!occasion || !preference) return;

    setLoading(true);
    setAdvice(null);
    setInspirationImg(null);

    const stylingText = await getStylingAdvice(occasion, preference);
    setAdvice(stylingText || "Unable to get advice right now.");

    if (stylingText) {
       const img = await generateOutfitInspiration(stylingText.slice(0, 200));
       setInspirationImg(img);
    }

    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-xl h-full shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-500">
        <div className="p-8">
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center space-x-2">
              <Sparkles className="text-rose-600" />
              <h2 className="text-2xl serif">Your Personal Stylist</h2>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full">
              <X />
            </button>
          </div>

          {!advice && !loading && (
            <div className="space-y-8">
              <p className="text-stone-500 text-sm leading-relaxed">
                Describe the occasion and your style preferences, and our AI will curate the perfect look for you.
              </p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-2">What's the occasion?</label>
                  <input 
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    placeholder="e.g., Summer Rooftop Wedding, Business Gala"
                    className="w-full border-b border-stone-200 py-3 focus:border-stone-900 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-2">Style Preferences</label>
                  <textarea 
                    value={preference}
                    onChange={(e) => setPreference(e.target.value)}
                    placeholder="e.g., Minimalist, monochrome, silk fabrics, comfortable but chic"
                    className="w-full border border-stone-200 p-4 h-32 focus:border-stone-900 outline-none transition-colors text-sm resize-none"
                  />
                </div>
                <button 
                  disabled={loading}
                  className="w-full bg-stone-900 text-white py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-stone-800 transition-colors flex items-center justify-center space-x-2"
                >
                  <Send size={16} />
                  <span>Generate Style Guide</span>
                </button>
              </form>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
              <Loader2 className="animate-spin text-stone-300" size={48} />
              <p className="serif text-xl">Curating your bespoke look...</p>
              <p className="text-stone-400 text-xs uppercase tracking-widest">Accessing global fashion database</p>
            </div>
          )}

          {advice && !loading && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom duration-700">
              <div className="bg-stone-50 p-6 rounded-lg">
                <h3 className="text-lg serif mb-4">The Elysian Recommendation</h3>
                <div className="text-stone-700 text-sm leading-relaxed whitespace-pre-wrap">
                  {advice}
                </div>
              </div>
              
              {inspirationImg && (
                <div className="space-y-4">
                   <h3 className="text-[10px] uppercase tracking-widest font-bold text-stone-400">Visual Inspiration</h3>
                   <img src={inspirationImg} alt="Outfit Inspiration" className="w-full h-auto rounded-lg shadow-lg border border-stone-100" />
                </div>
              )}

              <button 
                onClick={() => { setAdvice(null); setInspirationImg(null); }}
                className="w-full border border-stone-900 py-4 text-xs uppercase tracking-widest font-bold hover:bg-stone-50 transition-colors"
              >
                Start Over
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIStylist;
