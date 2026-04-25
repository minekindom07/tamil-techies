import React, { useState } from 'react';
import axios from 'axios';
import { PenTool, Loader2, Feather, Heart, Sparkles, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PoemGenerator = () => {
  const [formData, setFormData] = useState({
    title: '',
    tone: 'இனிமை',
    length: 4,
    extra: ''
  });
  const [loading, setLoading] = useState(false);
  const [poem, setPoem] = useState('');
  const [error, setError] = useState('');

  const tones = [
    "காதல் (Love)", 
    "பிரிவு (Separation)", 
    "கோபம் (Anger)", 
    "மகிழ்ச்சி (Happiness)", 
    "துக்கம் (Sadness)", 
    "இனிமை (Sweetness)", 
    "பாசம் (Affection)", 
    "இயற்கை (Nature)", 
    "தேசப்பற்று (Patriotism)", 
    "ஆன்மீகம் (Spiritual)", 
    "நகைச்சுவை (Humor)",
    "வாழ்க்கை (Life)",
    "நட்பு (Friendship)",
    "தத்துவம் (Philosophy)"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPoem('');
    setError('');

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    try {
      const response = await axios.post('/api/generate-poem', data);
      setPoem(response.data.poem);
    } catch (err) {
      setError(err.response?.data?.detail || 'கவிதையை உருவாக்க முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-4 mb-8 px-4"
      >
        <div className="p-4 bg-white rounded-2xl shadow-xl text-black">
          <PenTool size={32} />
        </div>
        <div>
          <h1 className="text-5xl font-black text-white tracking-tighter uppercase leading-none">கவிதை உருவாக்கி</h1>
          <p className="text-zinc-600 font-bold uppercase tracking-widest text-[14px] mt-1">Poem Generator</p>
        </div>
      </motion.div>

      <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl border border-white/10 space-y-6 bg-zinc-900/10 shadow-xl overflow-hidden relative">
        <div className="space-y-2">
          <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">📌 கவிதையின் தலைப்பு</label>
          <input
            type="text"
            required
            placeholder="எதைப்பற்றி கவிதை வேண்டும்..."
            className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-zinc-400 focus:outline-none focus:border-white/30 transition-all font-bold text-base"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">🎭 உணர்வு</label>
            <select
              className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-all appearance-none cursor-pointer font-bold text-sm"
              value={formData.tone}
              onChange={(e) => setFormData({...formData, tone: e.target.value})}
            >
              {tones.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">✍️ அடிகள்: {formData.length}</label>
            <input
              type="range"
              min="2"
              max="20"
              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white mt-4"
              value={formData.length}
              onChange={(e) => setFormData({...formData, length: parseInt(e.target.value)})}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">📝 கூடுதல் விபரங்கள்</label>
          <textarea
            placeholder="குறிப்பிட்ட தகவல்கள்..."
            className="w-full h-24 bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-zinc-400 focus:outline-none focus:border-white/30 transition-all resize-none font-medium text-sm leading-relaxed"
            value={formData.extra}
            onChange={(e) => setFormData({...formData, extra: e.target.value})}
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-white text-black font-black py-4 rounded-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group uppercase tracking-widest text-[13px] shadow-lg"
        >
          {loading ? <Loader2 className="animate-spin text-black" size={18} /> : <Feather className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" size={18} /> }
          {loading ? 'வடிக்கிறேன்...' : 'கவிதை உருவாக்கவும்'}
        </button>
      </form>

      {error && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-12 p-8 bg-zinc-900/50 border border-white/10 text-white rounded-[2rem] text-center font-bold tracking-widest uppercase text-xs"
        >
          {error}
        </motion.div>
      )}

      <AnimatePresence>
        {poem && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="mt-12 flex flex-col items-center w-full"
          >
            <div className="glass p-12 rounded-3xl border border-white/10 text-center w-full max-w-xl relative shadow-2xl bg-black group transition-all duration-700 hover:border-white/20">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 bg-white shadow-xl rounded-full">
                <Heart fill="black" className="text-black" size={24} />
              </div>
              <h2 className="text-xl font-black text-white mb-8 tracking-tighter opacity-30 uppercase italic">"{formData.title}"</h2>
              <div className="space-y-6 text-2xl leading-relaxed text-white italic font-serif whitespace-pre-wrap selection:bg-white selection:text-black">
                {poem}
              </div>
              <div className="mt-10 flex justify-center items-center gap-3">
                <Star size={12} className="text-zinc-800" />
                <div className="w-16 h-[1px] bg-zinc-800"></div>
                <Star size={12} className="text-zinc-800" />
              </div>
              <p className="mt-6 text-[11px] font-black text-zinc-700 tracking-[0.3em] uppercase">வடித்தது TECHIES AI</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PoemGenerator;
