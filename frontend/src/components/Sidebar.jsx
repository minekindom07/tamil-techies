import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, BookOpen, PenTool, Newspaper, FileText, 
  RefreshCcw, Mic, Headphones, Github, Users, Info
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { path: '/', icon: Home, label: 'முகப்பு', englishLabel: 'Dashboard' },
    { path: '/story', icon: BookOpen, label: 'கதை ஜெனரேட்டர்', englishLabel: 'Story Gen' },
    { path: '/poem', icon: PenTool, label: 'கவிதை ஜெனரேட்டர்', englishLabel: 'Poem Gen' },
    { path: '/news', icon: Newspaper, label: 'செய்தி ஜெனரேட்டர்', englishLabel: 'News Gen' },
    { path: '/summary', icon: FileText, label: 'சுருக்கம் ஜெனரேட்டர்', englishLabel: 'Summary Gen' },
    { path: '/convert', icon: RefreshCcw, label: 'உரை மாற்றி', englishLabel: 'Text Conv' },
    { path: '/audio-to-text', icon: Headphones, label: 'ஆடியோ உரைமாற்றி', englishLabel: 'Voice to Text' },
    { path: '/pronunciation', icon: Mic, label: 'உச்சரிப்பு சரிபார்ப்பு', englishLabel: 'Speech Check' },
  ];

  return (
    <div className="w-60 min-h-screen bg-black border-r border-white/10 flex flex-col p-2 fixed left-0 top-0 overflow-y-auto overflow-x-hidden">
      <div className="mb-4 px-2 py-6 border-b border-white/5 text-center">
        <h1 className="text-xl font-black text-white tracking-[-0.05em] uppercase leading-none">Tamil Techies</h1>
        <div className="flex items-center justify-center gap-1 mt-2">
          <div className="w-1 h-1 bg-white animate-pulse rounded-full"></div>
          <p className="text-[11px] text-zinc-700 font-black tracking-[0.3em] uppercase">Core Registry</p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5">
        <p className="px-4 py-2 text-[10px] font-black text-zinc-800 uppercase tracking-[0.5em]">Modules</p>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 group
              ${isActive 
                ? 'bg-white text-black shadow-lg shadow-white/5' 
                : 'text-zinc-600 hover:bg-zinc-900/50 hover:text-zinc-300'}
            `}
          >
            {({ isActive }) => (
              <>
                <item.icon size={14} className={isActive ? 'text-black' : 'text-zinc-700 group-hover:text-zinc-400'} />
                <div className="flex flex-col">
                  <span className="text-[14px] font-black tracking-tight uppercase leading-none">{item.label}</span>
                  <span className={`text-[10px] font-black uppercase tracking-widest mt-0.5 ${isActive ? 'text-zinc-600' : 'text-zinc-800'}`}>
                    {item.englishLabel}
                  </span>
                </div>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto px-4 mb-8">
        <div className="text-[10px] text-zinc-900 font-extrabold tracking-[0.4em] uppercase text-center">
          Core <br/> Registry
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
