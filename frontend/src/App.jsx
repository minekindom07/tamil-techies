import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import StoryGenerator from './components/StoryGenerator';
import PoemGenerator from './components/PoemGenerator';
import NewsGenerator from './components/NewsGenerator';
import SummaryGenerator from './components/SummaryGenerator';
import TextConverter from './components/TextConverter';
import AudioToText from './components/AudioToText';
import PronunciationCheck from './components/PronunciationCheck';

const App = () => {
  return (
    <Router>
      <div className="flex bg-black min-h-screen text-white">
        <Sidebar />
        
        <main className="flex-1 ml-60 p-6 relative overflow-hidden">
          {/* Background Gradient Orbs */}
          <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
          <div className="fixed bottom-[-10%] left-[10%] w-[400px] h-[400px] bg-zinc-900/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
          
          <div className="relative z-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/story" element={<StoryGenerator />} />
              <Route path="/poem" element={<PoemGenerator />} />
              <Route path="/news" element={<NewsGenerator />} />
              <Route path="/summary" element={<SummaryGenerator />} />
              <Route path="/convert" element={<TextConverter />} />
              <Route path="/audio-to-text" element={<AudioToText />} />
              <Route path="/pronunciation" element={<PronunciationCheck />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
};

export default App;
