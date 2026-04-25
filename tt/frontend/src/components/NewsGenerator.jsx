import React, { useState } from 'react';
import axios from 'axios';
import { Newspaper, Loader2, Play, Volume2, Share2, Clipboard, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NewsGenerator = () => {
  const [content, setContent] = useState('');
  const [mode, setMode] = useState('சாதாரண செய்தி');
  const [loading, setLoading] = useState(false);
  const [news, setNews] = useState('');
  const [audio, setAudio] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setNews('');
    setAudio('');
    setError('');

    const data = new FormData();
    data.append('content', content);
    data.append('mode', mode);

    try {
      const response = await axios.post('/api/generate-news', data);
      setNews(response.data.news);
      setAudio(response.data.audio);
    } catch (err) {
      setError(err.response?.data?.detail || 'செய்தியை உருவாக்க முடியவில்லை.');
    } finally {
      setLoading(false);
    }
  };

  const playAudio = () => {
    if (audio) {
      const audioObj = new Audio(`data:audio/mp3;base64,${audio}`);
      audioObj.play();
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-4 mb-8 px-4"
      >
        <div className="p-4 bg-white text-black rounded-2xl shadow-xl">
          <Newspaper size={32} />
        </div>
        <div>
          <h1 className="text-5xl font-black text-white tracking-tighter uppercase leading-none">செய்தி ஜெனரேட்டர்</h1>
          <p className="text-zinc-600 font-bold uppercase tracking-widest text-[14px] mt-1">News Generator</p>
        </div>
      </motion.div>

      <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl border border-white/10 space-y-6 bg-zinc-900/10 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 text-white/5 pointer-events-none">
          <Zap size={64} strokeWidth={1} />
        </div>
        
        <div className="space-y-2">
          <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">📝 செய்தித் தகவல்</label>
          <textarea
            required
            placeholder="தகவலை இங்கே உள்ளிடவும்..."
            className="w-full h-32 bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-zinc-400 focus:outline-none focus:border-white/30 transition-all font-medium text-base leading-relaxed"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
          <div className="space-y-2">
            <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">🎭 செய்தி நடை</label>
            <select
              className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-all appearance-none cursor-pointer font-bold text-sm"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
            >
              <option value="சாதாரண செய்தி (Normal News)">சாதாரண செய்தி</option>
              <option value="பரபரப்பான செய்தி (Breaking News)">பரபரப்பான செய்தி</option>
              <option value="தலைப்புச் செய்திகள் (Headlines)">தலைப்புச் செய்திகள்</option>
              <option value="வானொலி செய்தி (Radio News)">வானொலி செய்தி</option>
              <option value="விளையாட்டுச் செய்தி (Sports)">விளையாட்டுச் செய்தி</option>
              <option value="அரசியல் செய்தி (Politics)">அரசியல் செய்தி</option>
              <option value="தொழில்நுட்பச் செய்தி (Tech)">தொழில்நுட்பச் செய்தி</option>
              <option value="சினிமா செய்தி (Cinema)">சினிமா செய்தி</option>
              <option value="வானிலை அறிக்கை (Weather)">வானிலை அறிக்கை</option>
              <option value="உள்ளூர் செய்தி (Local)">உள்ளூர் செய்தி</option>
            </select>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-white text-black font-black py-4 rounded-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest text-[13px] shadow-lg h-[48px]"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Zap size={18} fill="black" /> }
            {loading ? 'உருவாக்குகிறேன்...' : 'செய்தி உருவாக்கு'}
          </button>
        </div>
      </form>

      {error && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 p-6 bg-zinc-900 border border-white/10 text-white rounded-2xl text-center font-bold tracking-widest uppercase text-sm"
        >
          {error}
        </motion.div>
      )}

      <AnimatePresence>
        {news && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12"
          >
            <div className="glass p-8 rounded-2xl border border-white/10 bg-black relative shadow-2xl overflow-hidden group">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-white/10 pb-6 gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-zinc-900 rounded-xl text-white">
                    <Newspaper size={24} />
                  </div>
                  <div>
                    <h3 className="text-[13px] font-black text-white tracking-[0.2em] uppercase">செய்தி அறிக்கை</h3>
                    <p className="text-[11px] text-zinc-600 font-bold uppercase tracking-widest">TECHIES CHANNEL</p>
                  </div>
                </div>
                {audio && (
                  <button 
                    onClick={playAudio}
                    className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full hover:scale-105 transition-all duration-300 font-black uppercase text-[12px] tracking-widest shadow-xl"
                  >
                    <Play fill="black" size={14} /> கேட்க
                  </button>
                )}
              </div>
              
              <div className="prose prose-invert max-w-none">
                <p className="text-2xl leading-relaxed text-zinc-100 font-bold selection:bg-white selection:text-black">
                  {news}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap gap-3 pt-8 border-t border-white/5">
                <button className="p-3 bg-zinc-900/50 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-xl transition-all border border-white/5">
                  <Share2 size={18} />
                </button>
                <button 
                  onClick={() => navigator.clipboard.writeText(news)}
                  className="p-3 bg-zinc-900/50 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-xl transition-all border border-white/5"
                >
                  <Clipboard size={18} />
                </button>
                <div className="ml-auto flex items-center gap-3">
                  <Volume2 size={20} className="text-zinc-800" />
                  <div className="h-1 w-16 bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-white w-2/3 shadow-[0_0_5px_white]"></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NewsGenerator;
