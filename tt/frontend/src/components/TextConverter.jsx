import React, { useState } from 'react';
import axios from 'axios';
import { RefreshCcw, Loader2, Sparkles, Wand2, Star, Ghost } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TextConverter = () => {
  const [inputText, setInputText] = useState('');
  const [targetDialect, setTargetDialect] = useState('சென்னை தமிழ்');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const dialects = [
    "சென்னை தமிழ் (Chennai)", 
    "கோவை தமிழ் (Coimbatore)", 
    "மதுரை தமிழ் (Madurai)", 
    "திருநெல்வேலி தமிழ் (Nellai)", 
    "நாஞ்சில் தமிழ் (Nanjil)",
    "கொங்கு தமிழ் (Kongu)",
    "இலங்கை தமிழ் (Jaffna)", 
    "முறைசாரா பேச்சுத் தமிழ் (Slang)",
    "இலக்கியத் தமிழ் (Literary)",
    "அலுவலகத் தமிழ் (Official)",
    "சமூக வலைதளத் தமிழ் (Social Media)",
    "மாணவர் தமிழ் (Student)",
    "பழங்காலத் தமிழ் (Ancient)",
    "தங்க்லீஷ் (Tanglish)"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult('');
    setError('');

    const data = new FormData();
    data.append('input_text', inputText);
    data.append('target_dialect', targetDialect);

    try {
      const response = await axios.post('/api/convert-text', data);
      setResult(response.data.result);
    } catch (err) {
      setError(err.response?.data?.detail || 'மாற்றம் தோல்வியடைந்தது.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-4 mb-8 px-4"
      >
        <div className="p-4 bg-white text-black rounded-2xl shadow-xl">
          <RefreshCcw size={32} />
        </div>
        <div>
          <h1 className="text-5xl font-black text-white tracking-tighter uppercase leading-none">தமிழ் உரை மாற்றி</h1>
          <p className="text-zinc-600 font-bold uppercase tracking-widest text-[14px] mt-1">Text Converter</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl border border-white/10 space-y-6 bg-zinc-900/10 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 text-white/5 pointer-events-none">
              <Sparkles size={48} strokeWidth={1} />
            </div>

            <div className="space-y-2">
              <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">📝 மூல உரை</label>
              <textarea
                required
                placeholder="உரையை இங்கே உள்ளிடவும்..."
                className="w-full h-32 bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-zinc-400 focus:outline-none focus:border-white/30 transition-all font-medium text-base leading-relaxed shadow-inner"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">🎭 இலக்கு நடை</label>
              <select
                className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-all appearance-none cursor-pointer font-bold text-sm"
                value={targetDialect}
                onChange={(e) => setTargetDialect(e.target.value)}
              >
                {dialects.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-white text-black font-black py-4 rounded-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group uppercase tracking-widest text-[13px] shadow-lg h-[48px]"
            >
              {loading ? <Loader2 className="animate-spin text-black" size={18} /> : <Wand2 size={18} /> }
              {loading ? 'மாற்றுகிறேன்...' : 'உரையை மாற்று'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!result && !loading && !error && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center p-10 glass rounded-2xl border border-white/5 bg-zinc-900/5 text-center min-h-[400px] border-dashed"
              >
                <div className="mb-4 p-6 bg-zinc-900/50 rounded-full text-zinc-800 shadow-inner">
                  <Star size={48} strokeWidth={1} />
                </div>
                <h3 className="text-2xl font-black text-zinc-600 mb-1 uppercase tracking-tight">மாற்றம் இங்கே தோன்றும்</h3>
                <p className="text-zinc-700 font-bold uppercase tracking-widest text-[11px]">DIALECT ENGINE READY</p>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center p-10 glass rounded-2xl border border-white/5 bg-zinc-900/5 min-h-[400px]"
              >
                <Loader2 className="animate-spin text-white mb-6" size={48} strokeWidth={4} />
                <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter">மாற்றுகிறேன்...</h3>
                <p className="text-zinc-600 animate-pulse font-black uppercase tracking-widest text-[11px]">PROCESSING LINGUISTICS</p>
              </motion.div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full p-10 bg-zinc-900/50 border border-white/10 text-white rounded-2xl text-center min-h-[400px] flex flex-col items-center justify-center"
              >
                <Ghost size={48} className="mb-6 text-zinc-800" strokeWidth={1} />
                <h3 className="text-xl font-black mb-2 uppercase">மன்னிக்கவும்!</h3>
                <p className="text-zinc-500 font-bold max-w-sm mb-8 tracking-wide text-base">{error}</p>
                <button 
                  onClick={() => setError('')}
                  className="px-8 py-3 bg-white text-black font-black rounded-xl hover:scale-105 active:scale-95 transition-all uppercase tracking-widest text-[10px]"
                >
                  மீண்டும் முயற்சி செய்க
                </button>
              </motion.div>
            )}

            {result && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass p-10 rounded-2xl border border-white/10 bg-black relative shadow-2xl min-h-[400px] group overflow-hidden"
              >
                <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-6 uppercase font-bold text-[12px] tracking-[0.3em] text-zinc-700">
                  <Star fill="currentColor" size={14} />
                  மாற்றப்பட்ட உரை
                </div>

                <div className="prose prose-invert max-w-none">
                  <p className="text-2xl leading-relaxed text-zinc-200 font-bold selection:bg-white selection:text-black mb-10">
                    {result}
                  </p>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-wrap gap-6 items-center justify-between text-[8px] font-black tracking-[0.5em] text-zinc-800 uppercase">
                  <span>TECHIES ENGINE</span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(result)}
                    className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl hover:scale-105 transition-all font-black uppercase text-[10px] tracking-widest shadow-lg"
                  >
                    நகல்
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default TextConverter;
