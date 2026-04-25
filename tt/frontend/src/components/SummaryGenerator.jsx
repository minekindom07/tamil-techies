import React, { useState } from 'react';
import axios from 'axios';
import { FileText, Loader2, Sparkles, Wand2, Star, Ghost } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SummaryGenerator = () => {
  const [formData, setFormData] = useState({
    mode: 'சுருக்கம்',
    story: '',
    focus: '',
    length: 'குறுகிய'
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult('');
    setError('');

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    try {
      const response = await axios.post('/api/process-story', data);
      setResult(response.data.result);
    } catch (err) {
      setError(err.response?.data?.detail || 'செயல்முறை தோல்வியடைந்தது.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4 mb-8 px-4"
      >
        <div className="p-4 bg-white text-black rounded-2xl shadow-xl">
          <FileText size={32} />
        </div>
        <div>
          <h1 className="text-5xl font-black text-white tracking-tighter uppercase leading-none">சுருக்கம் & விரிவாக்கம்</h1>
          <p className="text-zinc-600 font-bold uppercase tracking-widest text-[14px] mt-1">Summary Generator</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl border border-white/10 space-y-6 bg-zinc-900/10 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 text-white/5 pointer-events-none">
              <Sparkles size={48} strokeWidth={1} />
            </div>

            <div className="flex gap-3 p-1.5 bg-zinc-900/50 rounded-xl border border-white/5 relative z-10">
              {['சுருக்கம்', 'விரிவாக்கம்'].map(m => (
                <button
                  key={m}
                  type="button"
                  className={`flex-1 py-2.5 rounded-lg font-bold uppercase transition-all text-[13px] tracking-widest ${formData.mode === m ? 'bg-white text-black shadow-lg' : 'text-zinc-400 hover:text-white'}`}
                  onClick={() => setFormData({...formData, mode: m})}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">📝 மூலம்</label>
              <textarea
                required
                placeholder="உரையை உள்ளிடவும்..."
                className="w-full h-32 bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-zinc-400 focus:outline-none focus:border-white/30 transition-all font-medium text-base leading-relaxed"
                value={formData.story}
                onChange={(e) => setFormData({...formData, story: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">🎯 கவனம்</label>
              <input
                type="text"
                placeholder="முக்கிய அம்சங்கள்..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-zinc-400 focus:outline-none focus:border-white/30 transition-all font-bold text-sm"
                value={formData.focus}
                onChange={(e) => setFormData({...formData, focus: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">📏 நீளம்</label>
              <select
                className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-all appearance-none cursor-pointer font-bold text-sm"
                value={formData.length}
                onChange={(e) => setFormData({...formData, length: e.target.value})}
              >
                <option value="மிகக் குறுகிய (Bullet Points)">மிகக் குறுகிய</option>
                <option value="குறுகிய (Short)">குறுகிய</option>
                <option value="நடுத்தர (Medium)">நடுத்தர</option>
                <option value="நீண்ட (Long)">நீண்ட</option>
                <option value="மிக நீண்ட (Extensive)">மிக நீண்ட</option>
                <option value="ஆராய்ச்சி கட்டுரை (Analysis)">ஆய்வறிக்கை</option>
              </select>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-white text-black font-black py-4 rounded-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group uppercase tracking-widest text-[13px] shadow-lg h-[48px]"
            >
              {loading ? <Loader2 className="animate-spin text-black" size={18} /> : <Wand2 className="group-hover:rotate-12 transition-transform" size={18} /> }
              {loading ? 'செய்கிறேன்...' : `${formData.mode}`}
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
                <div className="mb-4 p-6 bg-zinc-900/50 rounded-full text-zinc-800">
                  <Star size={48} strokeWidth={1} />
                </div>
                <h3 className="text-2xl font-black text-zinc-600 mb-1 uppercase tracking-tight">முடிவு இங்கே தோன்றும்</h3>
                <p className="text-zinc-700 font-bold uppercase tracking-widest text-[11px]">CONTENT ANALYZER READY</p>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center p-10 glass rounded-2xl border border-white/5 bg-zinc-900/5 min-h-[400px]"
              >
                <Loader2 className="animate-spin text-white mb-6" size={48} strokeWidth={4} />
                <h3 className="text-2xl font-black text-white mb-2 uppercase">ஆய்வு செய்கிறேன்...</h3>
                <p className="text-zinc-700 animate-pulse font-black uppercase tracking-widest text-[11px]">PROCESSING</p>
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
                className="glass p-10 rounded-2xl border border-white/10 bg-black shadow-2xl min-h-[400px] overflow-hidden"
              >
                <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-6 uppercase font-bold text-[12px] tracking-[0.3em] text-zinc-700">
                  <Star fill="currentColor" size={14} />
                  முடிவு அறிக்கை
                </div>
                <div className="prose prose-invert max-w-none">
                  <p className="text-2xl leading-relaxed text-zinc-200 font-bold selection:bg-white selection:text-black mb-10">
                    {result}
                  </p>
                </div>
                <div className="pt-10 border-t border-white/5 flex justify-between items-center text-[11px] font-black tracking-[0.5em] text-zinc-800 uppercase">
                  <span>TECHIES ENGINE</span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(result)}
                    className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl hover:scale-105 transition-all font-black uppercase text-[13px] tracking-widest shadow-lg"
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

export default SummaryGenerator;
