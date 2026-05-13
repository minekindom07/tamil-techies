import React, { useState } from 'react';
import axios from 'axios';
import { BookOpen, Loader2, Sparkles, Wand2, Star, Ghost } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const StoryGenerator = () => {
  const [formData, setFormData] = useState({
    title: '',
    genre: 'நீதி கதை',
    length: 'குறுகிய',
    characters: 2,
    extra: ''
  });
  const [loading, setLoading] = useState(false);
  const [story, setStory] = useState('');
  const [error, setError] = useState('');

  const genres = [
    "நீதி கதை (Moral)", 
    "திகில் (Horror)", 
    "நகைச்சுவை (Comedy)", 
    "சமூக (Social)", 
    "சயின்ஸ் பிக்ஷன் (Sci-Fi)", 
    "வரலாற்று (Historical)", 
    "மர்மம் (Mystery)", 
    "அதிரடி (Action)", 
    "காதல் (Romance)", 
    "ஆன்மீகம் (Spiritual)", 
    "சிறுவர் கதைகள் (Kids)", 
    "நாட்டுப்புற கதை (Folklore)",
    "சாகசம் (Adventure)",
    "தொழில்நுட்பம் (Tech)"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStory('');
    setError('');

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    try {
      const response = await axios.post('/api/generate-story', data);
      setStory(response.data.story);
    } catch (err) {
      setError(err.response?.data?.detail || 'கதையை உருவாக்க முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4 mb-8 px-4"
      >
        <div className="p-4 bg-white rounded-2xl shadow-xl text-black">
          <BookOpen size={32} />
        </div>
        <div>
          <h1 className="text-5xl font-black text-white tracking-tighter uppercase leading-none">கதை உருவாக்கி</h1>
          <p className="text-zinc-600 font-bold uppercase tracking-widest text-[14px] mt-1">Story Generator</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Form Section */}
        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl border border-white/10 space-y-6 bg-zinc-900/10 shadow-xl">
            <div className="space-y-2">
              <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">📌 கதையின் தலைப்பு</label>
              <input
                type="text"
                required
                placeholder="தலைப்பை உள்ளிடவும்..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-zinc-400 focus:outline-none focus:border-white/30 transition-all font-bold text-base"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">🎭 வகை</label>
                <select
                  className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-all appearance-none cursor-pointer text-sm font-bold"
                  value={formData.genre}
                  onChange={(e) => setFormData({...formData, genre: e.target.value})}
                >
                  {genres.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">📏 நீளம்</label>
                <select
                  className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-all appearance-none cursor-pointer text-sm font-bold"
                  value={formData.length}
                  onChange={(e) => setFormData({...formData, length: e.target.value})}
                >
                  <option value="மிகக் குறுகிய (Very Short)">மிகக் குறுகிய</option>
                  <option value="குறுகிய (Short)">குறுகிய</option>
                  <option value="நடுத்தர (Medium)">நடுத்தர</option>
                  <option value="நீண்ட (Long)">நீண்ட</option>
                  <option value="மிக நீண்ட (Very Long)">மிக நீண்ட</option>
                  <option value="தொடர் (Series)">தொடர்</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">👥 கதாபாத்திரங்கள்: {formData.characters}</label>
              <input
                type="range"
                min="1"
                max="15"
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white mt-2"
                value={formData.characters}
                onChange={(e) => setFormData({...formData, characters: parseInt(e.target.value)})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">📝 கூடுதல் தகவல்கள்</label>
              <textarea
                placeholder="சிறப்பு தகவல்கள்..."
                className="w-full h-24 bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-zinc-400 focus:outline-none focus:border-white/30 transition-all resize-none font-medium text-sm"
                value={formData.extra}
                onChange={(e) => setFormData({...formData, extra: e.target.value})}
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-white text-black font-black py-4 rounded-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group shadow-lg uppercase tracking-widest text-[13px]"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : <Wand2 className="group-hover:rotate-12 transition-transform" size={18} /> }
              {loading ? 'உருவாக்குகிறேன்...' : 'கதை உருவாக்கு'}
            </button>
          </form>
        </div>

        {/* Output Section */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!story && !loading && !error && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center p-10 glass rounded-2xl border border-white/5 bg-zinc-900/5 text-center min-h-[400px] border-dashed"
              >
                <div className="mb-4 p-4 bg-zinc-900/50 rounded-full text-zinc-800">
                  <Star size={40} strokeWidth={1} />
                </div>
                <h3 className="text-2xl font-black text-zinc-600 mb-1 uppercase tracking-tight">முடிவு இங்கே தோன்றும்</h3>
                <p className="text-zinc-800 text-[12px] font-bold uppercase tracking-widest">CONTENT ANALYZER READY</p>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center p-12 glass rounded-[3rem] border border-white/5 bg-zinc-900/5 min-h-[500px]"
              >
                <Loader2 className="animate-spin text-white mb-6" size={64} />
                <h3 className="text-3xl font-black text-white mb-2">கதையை வடிக்கின்றேன்...</h3>
                <p className="text-zinc-500 animate-pulse font-medium">தயவுசெய்து ஒரு கணம் காத்திருக்கவும்.</p>
              </motion.div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 bg-zinc-900/50 border border-white/10 text-white rounded-[2rem] text-center min-h-[500px] flex flex-col items-center justify-center"
              >
                <Ghost size={64} className="mb-6 text-zinc-700" />
                <h3 className="text-2xl font-black mb-4">மன்னிக்கவும்!</h3>
                <p className="text-zinc-400 font-medium mb-8 max-w-sm">{error}</p>
                <button 
                  onClick={() => setError('')}
                  className="px-8 py-3 bg-white text-black font-bold rounded-xl"
                >
                  மீண்டும் முயற்சி செய்க
                </button>
              </motion.div>
            )}

            {story && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-10 rounded-[2.5rem] border border-white/10 bg-black relative shadow-xl min-h-[400px] group"
              >
                <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-6 uppercase font-bold text-[12px] tracking-[0.3em] text-zinc-600">
                  <Star fill="currentColor" size={14} />
                  உருவாக்கப்பட்ட படைப்பு
                </div>
                <div className="prose prose-invert max-w-none">
                  <p className="text-lg leading-relaxed text-zinc-200 font-medium whitespace-pre-wrap selection:bg-white selection:text-black">
                    {story}
                  </p>
                </div>
                <div className="mt-10 pt-6 border-t border-white/10 flex justify-between items-center text-[11px] font-black tracking-[0.3em] text-zinc-700 uppercase">
                  <span>TECHIES ENGINE</span>
                  <span>{new Date().toLocaleDateString('ta-IN')}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default StoryGenerator;
