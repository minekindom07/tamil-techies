import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, BookOpen, PenTool, Newspaper, FileText, 
  RefreshCcw, Mic, Headphones, ArrowRight, ShieldCheck, Zap, Globe, Users
} from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const navigate = useNavigate();

  const tools = [
    { 
      path: '/story', 
      icon: BookOpen, 
      title: 'கதை ஜெனரேட்டர்', 
      englishTitle: 'Story Generator',
      desc: 'உங்களுக்கு பிடித்த வகையில் சுவாரசியமான கதைகளை உருவாக்குங்கள்.', 
      color: 'white',
      accent: 'zinc-500'
    },
    { 
      path: '/poem', 
      icon: PenTool, 
      title: 'கவிதை ஜெனரேட்டர்', 
      englishTitle: 'Poem Generator',
      desc: 'அழகான தமிழ் கவிதைகளை நொடியில் வடித்திடுங்கள்.', 
      color: 'white',
      accent: 'zinc-500'
    },
    { 
      path: '/news', 
      icon: Newspaper, 
      title: 'செய்தி ஜெனரேட்டர்', 
      englishTitle: 'News Generator',
      desc: 'எந்தவொரு தகவலையு செய்தியாக மாற்றித் தருகிறோம்.', 
      color: 'white',
      accent: 'zinc-500'
    },
    { 
      path: '/summary', 
      icon: FileText, 
      title: 'சுருக்கம் ஜெனரேட்டர்', 
      englishTitle: 'Summary Generator',
      desc: 'நீண்ட கதைகளை அல்லது உரைகளை சுருக்கமாகவும், தெளிவாகவும் பெறுங்கள்.', 
      color: 'white',
      accent: 'zinc-500'
    },
    { 
      path: '/convert', 
      icon: RefreshCcw, 
      title: 'உரை மாற்றி', 
      englishTitle: 'Text Converter',
      desc: 'தமிழ் உரையை பல்வேறு வட்டார வழக்குகளில் மாற்றியமைக்கலாம்.', 
      color: 'white',
      accent: 'zinc-500'
    },
    { 
      path: '/audio-to-text', 
      icon: Headphones, 
      title: 'ஆடியோ உரைமாற்றி', 
      englishTitle: 'Audio To Text',
      desc: 'பேச்சை உரையாக மாற்றும் நவீன வசதி.', 
      color: 'white',
      accent: 'zinc-500'
    },
    { 
      path: '/pronunciation', 
      icon: Mic, 
      title: 'உச்சரிப்பு சரிபார்ப்பு', 
      englishTitle: 'Pronunciation Check',
      desc: 'உங்கள் தமிழ் உச்சரிப்பை சரிபார்த்து மேம்படுத்துங்கள்.', 
      color: 'white',
      accent: 'zinc-500'
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="max-w-6xl mx-auto py-6 px-4">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        class="glass p-6 rounded-2xl border border-white/5 mb-6 relative overflow-hidden bg-black shadow-xl"
      >
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1 text-center md:text-left space-y-2">
            <div className="mb-2">
              <div className="w-8 h-1 bg-white/20 rounded-full"></div>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white leading-none tracking-tighter uppercase">
              Tamil <br className="hidden md:block" /> Techies AI
            </h1>
            <p className="text-[15px] text-zinc-600 font-black max-w-sm leading-relaxed uppercase tracking-widest pt-1">
              Advanced Phonetics & Linguistic Intelligence Hub.
            </p>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start pt-3">
              <button 
                onClick={() => navigate('/story')}
                className="bg-white text-black font-black px-5 py-3 rounded-xl hover:scale-105 transition-all duration-300 flex items-center gap-3 text-[14px] tracking-widest uppercase shadow-lg"
              >
                INITIALIZE <ArrowRight size={14} />
              </button>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-2 opacity-50">
            <div className="space-y-2">
              <div className="glass p-3 rounded-lg border border-white/5 bg-zinc-900/5">
                <ShieldCheck size={16} className="text-white mb-1" />
                <h4 className="font-black text-white text-[12px] uppercase tracking-wide">SECURE</h4>
              </div>
              <div className="glass p-3 rounded-lg border border-white/5 bg-zinc-900/5">
                <Globe size={16} className="text-white mb-1" />
                <h4 className="font-black text-white text-[10px] uppercase tracking-wide">GLOBAL</h4>
              </div>
            </div>
            <div className="pt-3 space-y-2">
              <div className="glass p-3 rounded-lg border border-white/5 bg-zinc-900/5">
                <RefreshCcw size={16} className="text-white mb-1" />
                <h4 className="font-black text-white text-[10px] uppercase tracking-wide">MODERN</h4>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tools Grid */}
      <div className="mb-8">
        <div className="flex items-end justify-between mb-6 px-2">
          <div>
            <h2 className="text-3xl font-black text-white mb-1 uppercase tracking-tight">பிரதான கருவிகள்</h2>
            <p className="text-zinc-700 text-[13px] font-black uppercase tracking-[0.3em]">Main Tools • AI Hub</p>
          </div>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {tools.map((tool, idx) => (
            <motion.div
              key={idx}
              variants={item}
              onClick={() => navigate(tool.path)}
              className="glass p-6 rounded-2xl border border-white/5 group cursor-pointer bg-black/50 hover:bg-zinc-900/50 transition-all duration-500"
            >
              <div className="mb-4 p-3 bg-white text-black inline-block rounded-lg group-hover:scale-110 shadow-lg transition-all duration-300">
                <tool.icon size={20} />
              </div>
              <h3 className="text-lg font-black text-white group-hover:translate-x-1 transition-transform uppercase tracking-tight leading-tight">
                {tool.title}
              </h3>
              <p className="text-[12px] font-black text-zinc-700 uppercase tracking-[0.2em] mb-2 group-hover:text-zinc-500 transition-colors">
                {tool.englishTitle}
              </p>
              <p className="text-zinc-600 font-bold leading-relaxed text-[12px] group-hover:text-zinc-400 transition-colors mb-3 line-clamp-2 uppercase tracking-tighter">
                {tool.desc}
              </p>
              <div className="flex items-center gap-1 text-[8px] font-black text-white tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                LAB <ArrowRight size={10} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 flex flex-col items-center justify-center opacity-30 group cursor-default">
        <div className="text-[10px] text-zinc-600 font-black tracking-[0.6em] uppercase">
          © 2026 TAMIL TECHIES • TT ENGINE
        </div>
      </footer>
    </div>
  );
};

export default Home;
