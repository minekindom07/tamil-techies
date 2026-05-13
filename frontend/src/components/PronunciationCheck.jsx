import React, { useState } from 'react';
import axios from 'axios';
import { Languages, Loader2, Play, Mic, Star, CheckCircle, Target, Sparkles, Ghost, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PronunciationCheck = () => {
  const [inputText, setInputText] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  const mediaRecorderRef = React.useRef(null);
  const audioChunksRef = React.useRef([]);
  const timerRef = React.useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const recordedFile = new File([audioBlob], 'recorded_audio.wav', { type: 'audio/wav' });
        setFile(recordedFile);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingTime(0);
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (err) {
      setError('மைக்ரோபோனை அணுக முடியவில்லை.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(timerRef.current);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!file || !inputText) return;

    setLoading(true);
    setReport(null);
    setError('');

    const data = new FormData();
    data.append('audio', file);
    data.append('practice_text', inputText);

    try {
      const response = await axios.post('/api/check-pronunciation', data);
      setReport(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'உச்சரிப்பைச் சரிபார்க்க முடியவில்லை.');
    } finally {
      setLoading(false);
    }
  };

  const playCorrectAudio = () => {
    if (report?.audio) {
      const audioObj = new Audio(`data:audio/mp3;base64,${report.audio}`);
      audioObj.play();
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-4 mb-8 px-4"
      >
        <div className="p-4 bg-white text-black rounded-2xl shadow-xl">
          <Languages size={32} />
        </div>
        <div>
          <h1 className="text-5xl font-black text-white tracking-tighter uppercase leading-none">உச்சரிப்புச் சரிபார்ப்பு</h1>
          <p className="text-zinc-600 font-bold uppercase tracking-widest text-[14px] mt-1">Pronunciation Check</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div className="glass p-8 rounded-2xl border border-white/10 space-y-6 bg-zinc-900/10 shadow-xl relative overflow-hidden">
            <div className="space-y-2">
              <label className="text-[12px] font-black text-zinc-600 uppercase tracking-widest px-1">📝 மூலம்</label>
              <textarea
                required
                placeholder="உரையை இங்கே உள்ளிடவும்..."
                className="w-full h-24 bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-zinc-400 focus:outline-none focus:border-white/30 transition-all font-medium text-lg leading-relaxed"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={isRecording ? stopRecording : startRecording}
                className={`flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-6 transition-all group ${isRecording ? 'border-red-500 bg-red-500/5' : 'border-white/10 hover:bg-white/5 hover:border-white/20'}`}
              >
                <div className={`p-4 rounded-full mb-2 transition-all ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-zinc-900/50 text-zinc-700 group-hover:bg-white group-hover:text-black'}`}>
                  <Mic size={24} />
                </div>
                <span className="text-[8px] font-black uppercase tracking-widest text-center">
                  {isRecording ? formatTime(recordingTime) : 'நேரடிப் பதிவு'}
                </span>
              </button>

              <label className="flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-2xl p-6 cursor-pointer hover:bg-white/5 hover:border-white/20 transition-all group">
                <input 
                  type="file" 
                  accept="audio/*" 
                  className="hidden" 
                  onChange={(e) => setFile(e.target.files[0])} 
                />
                <div className="p-4 bg-zinc-900/50 rounded-full mb-2 text-zinc-700 group-hover:bg-white group-hover:text-black transition-all">
                  <Play size={24} />
                </div>
                <span className="text-[11px] font-black uppercase tracking-widest text-center">பதிவேற்று</span>
              </label>
            </div>

            {file && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 border border-white/10 rounded-xl bg-white/5 flex items-center justify-between"
              >
                <span className="text-[10px] font-bold text-white truncate max-w-[150px]">{file.name}</span>
                <button onClick={() => setFile(null)} className="text-red-500 uppercase text-[11px] font-black tracking-widest">நீக்கு</button>
              </motion.div>
            )}

            <button 
              onClick={handleSubmit}
              disabled={loading || !file || !inputText}
              className="w-full bg-white text-black font-black py-4 rounded-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest text-[13px] shadow-lg h-[48px]"
            >
              {loading ? <Loader2 className="animate-spin text-black" size={18} /> : <Target size={18} /> }
              {loading ? 'சரிபார்க்கிறேன்...' : 'உச்சரிப்பைச் சரிபார்'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!report && !loading && !error && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center p-10 glass rounded-2xl border border-white/5 bg-zinc-900/5 text-center min-h-[350px] border-dashed"
              >
                <div className="mb-4 p-6 bg-zinc-900/50 rounded-full text-zinc-800">
                  <Star size={48} strokeWidth={1} />
                </div>
                <h3 className="text-2xl font-black text-zinc-600 mb-1 uppercase tracking-tight">ஆய்வு அறிக்கை</h3>
                <p className="text-zinc-700 font-bold uppercase tracking-widest text-[12px]">ANALYSIS ENGINE READY</p>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center p-10 glass rounded-2xl border border-white/5 bg-zinc-900/5 min-h-[350px]"
              >
                <Loader2 className="animate-spin text-white mb-6" size={48} strokeWidth={4} />
                <h3 className="text-2xl font-black text-white mb-2 uppercase">ஒப்பிடுகிறேன்...</h3>
                <p className="text-zinc-600 animate-pulse font-black uppercase tracking-widest text-[12px]">PHONETIC ALIGNMENT</p>
              </motion.div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full p-10 bg-zinc-900/50 border border-white/10 text-white rounded-2xl text-center min-h-[350px] flex flex-col items-center justify-center"
              >
                <Ghost size={48} className="mb-6 text-zinc-800" strokeWidth={1} />
                <h3 className="text-xl font-black mb-2 uppercase">தவறு நிகழ்ந்துவிட்டது</h3>
                <p className="text-zinc-500 font-bold max-w-sm mb-8 tracking-wide text-base">{error}</p>
                <button 
                  onClick={() => setError('')}
                  className="px-8 py-3 bg-white text-black font-black rounded-xl hover:scale-105 active:scale-95 transition-all uppercase tracking-widest text-[13px]"
                >
                  மீண்டும் முயற்சி செய்க
                </button>
              </motion.div>
            )}

            {report && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass p-10 rounded-2xl border border-white/10 bg-black relative shadow-2xl min-h-[350px] overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-10 text-white/5 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
                  <Star size={120} strokeWidth={1} />
                </div>

                <div className="flex flex-col md:flex-row items-center gap-8 mb-8 relative z-10 border-b border-white/10 pb-8">
                  <div className="relative">
                    <div className="absolute inset-0 bg-white blur-2xl opacity-10"></div>
                    <div className="relative w-24 h-24 rounded-full border-4 border-white/10 flex items-center justify-center bg-zinc-900 shadow-xl">
                      <span className="text-3xl font-black text-white">{report.similarity_ratio}%</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-black text-white tracking-tighter uppercase mb-1">உச்சரிப்புத் திறன்</h3>
                    <div className="flex items-center gap-3">
                      <div className="h-1.5 w-24 bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full bg-white transition-all duration-1000" style={{ width: `${report.similarity_ratio}%` }}></div>
                      </div>
                      <span className="text-[11px] text-zinc-500 font-black tracking-widest uppercase">SCORE</span>
                    </div>
                  </div>
                  {report.audio && (
                    <button 
                      onClick={playCorrectAudio}
                      className="flex items-center gap-2 px-6 py-3 bg-zinc-900 border border-white/10 text-white rounded-xl hover:bg-white hover:text-black transition-all font-black uppercase text-[12px] tracking-widest"
                    >
                      <Volume2 size={16} /> சரியான உச்சரிப்பு
                    </button>
                  )}
                </div>

                <div className="space-y-6 relative z-10 mb-8">
                  <div className="p-6 bg-zinc-900/50 rounded-xl border border-white/5">
                    <h4 className="text-[11px] font-black text-zinc-700 uppercase tracking-widest mb-2">நீங்கள் உச்சரித்தது</h4>
                    <p className="text-2xl font-black text-white tracking-tight leading-relaxed italic">"{report.transcribed_text || '...'}"</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-5 bg-white/5 rounded-xl border border-white/5 shadow-inner">
                      <p className="text-zinc-700 font-black uppercase text-[11px] tracking-widest mb-1">துல்லியம்</p>
                      <p className="text-3xl font-black text-white tracking-tighter">{report.similarity_ratio}%</p>
                    </div>
                    <div className="p-5 bg-white/5 rounded-xl border border-white/5 shadow-inner text-center">
                      <p className="text-zinc-700 font-black uppercase text-[11px] tracking-widest mb-1">முடிவு</p>
                      <p className={`text-sm font-black uppercase tracking-tighter ${report.similarity_ratio > 80 ? 'text-green-500' : 'text-orange-500'}`}>
                        {report.similarity_ratio > 80 ? 'அருமை!' : 'முயற்சி தேவை'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex items-center justify-between relative z-10 text-[8px] font-black tracking-[0.5em] text-zinc-800 uppercase">
                  <div className="flex gap-2">
                    <Sparkles size={12} className="text-zinc-900" />
                    <Sparkles size={12} className="text-zinc-900" />
                  </div>
                  <button 
                    onClick={() => setReport(null)}
                    className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl hover:scale-105 transition-all font-black uppercase text-[13px] tracking-widest shadow-lg"
                  >
                    மீண்டும்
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

export default PronunciationCheck;
