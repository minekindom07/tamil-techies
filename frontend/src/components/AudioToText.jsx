import React, { useState } from 'react';
import axios from 'axios';
import { Mic, Loader2, Play, FileAudio, Clipboard, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AudioToText = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState('');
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
    if (!file) return;

    setLoading(true);
    setText('');
    setError('');

    const data = new FormData();
    data.append('audio', file);

    try {
      const response = await axios.post('/api/audio-to-text', data);
      setText(response.data.text);
    } catch (err) {
      setError(err.response?.data?.detail || 'ஒலியை உரையாக மாற்ற முடியவில்லை.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-4 mb-8 px-4"
      >
        <div className="p-4 bg-white text-black rounded-2xl shadow-xl">
          <Mic size={32} />
        </div>
        <div>
          <h1 className="text-5xl font-black text-white tracking-tighter uppercase leading-none">ஆடியோ உரை மாற்றி</h1>
          <p className="text-zinc-600 font-bold uppercase tracking-widest text-[14px] mt-1">Audio To Text</p>
        </div>
      </motion.div>

      <div className="glass p-8 rounded-2xl border border-white/10 space-y-6 bg-zinc-900/10 shadow-xl relative overflow-hidden text-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div 
            className={`flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-8 transition-all group ${isRecording ? 'border-red-500 bg-red-500/5' : 'border-white/10 hover:bg-white/5 hover:border-white/20'}`}
          >
            <div className={`p-6 rounded-full mb-4 transition-all ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-zinc-900/50 text-zinc-700 group-hover:bg-white group-hover:text-black'}`}>
              <Mic size={48} strokeWidth={1} />
            </div>
            <h3 className="text-xl font-black text-white tracking-tighter uppercase mb-1">
              {isRecording ? 'பதிவாகிறது...' : 'நேரடிப் பதிவு'}
            </h3>
            {isRecording && (
              <p className="text-red-500 font-mono font-bold text-sm mb-4">{formatTime(recordingTime)}</p>
            )}
            <button
              onClick={isRecording ? stopRecording : startRecording}
              className={`px-8 py-3 rounded-xl font-black uppercase text-[13px] tracking-widest transition-all ${isRecording ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-white text-black hover:scale-105'}`}
            >
              {isRecording ? 'பதிவை நிறுத்து' : 'தொடங்கு'}
            </button>
          </div>

          <label className="flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-2xl p-8 cursor-pointer hover:bg-white/5 hover:border-white/20 transition-all group">
            <input 
              type="file" 
              accept="audio/*" 
              className="hidden" 
              onChange={(e) => setFile(e.target.files[0])} 
            />
            <div className="p-6 bg-zinc-900/50 rounded-full mb-4 text-zinc-700 group-hover:bg-white group-hover:text-black transition-all">
              <FileAudio size={48} strokeWidth={1} />
            </div>
            <h3 className="text-xl font-black text-white tracking-tighter uppercase mb-1">கோப்பைப் பதிவேற்று</h3>
            <span className="text-zinc-700 font-bold uppercase tracking-widest text-[11px]">MP3, WAV, M4A ARE SUPPORTED</span>
          </label>
        </div>

        {file && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 border border-white/10 rounded-2xl bg-white/5 flex flex-col items-center group relative"
          >
            <div className="flex items-center gap-4 w-full">
              <div className="p-3 bg-white text-black rounded-xl">
                <CheckCircle2 size={20} />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-bold text-white mb-0.5 uppercase tracking-tight truncate max-w-[200px]">{file.name}</p>
                <p className="text-zinc-700 font-black tracking-widest uppercase text-[11px]">
                  {(file.size / (1024 * 1024)).toFixed(2)} MB • READY
                </p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setFile(null)}
                  className="px-4 py-2 bg-zinc-900 border border-white/10 text-zinc-600 hover:text-white rounded-lg font-black uppercase text-[11px] tracking-widest transition-all"
                >
                  நீக்கு
                </button>
                <button 
                  onClick={handleSubmit}
                  disabled={loading}
                  className="px-6 py-2 bg-white text-black rounded-lg font-black uppercase text-[11px] tracking-widest transition-all hover:scale-105 disabled:opacity-50"
                >
                  {loading ? 'மாற்றுகிறேன்...' : 'உரையாக மாற்று'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-6 bg-zinc-900/50 border border-white/10 text-white rounded-2xl flex items-center gap-4"
        >
          <div className="p-3 bg-red-900/20 text-red-500 rounded-full">
            <AlertCircle size={24} />
          </div>
          <div>
            <h4 className="text-[12px] font-black uppercase tracking-widest mb-0.5 text-red-500">பிழை</h4>
            <p className="font-bold opacity-60 text-sm italic">{error}</p>
          </div>
        </motion.div>
      )}

      <AnimatePresence>
        {text && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12"
          >
            <div className="glass p-10 rounded-2xl border border-white/10 bg-black relative shadow-2xl group overflow-hidden">
              <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-6 uppercase font-bold text-[12px] tracking-[0.3em] text-zinc-700">
                <Clipboard size={14} />
                மாற்றப்பட்ட உரை
              </div>

              <div className="prose prose-invert max-w-none">
                <p className="text-2xl leading-relaxed text-zinc-200 font-bold selection:bg-white selection:text-black mb-10 whitespace-pre-wrap">
                  {text}
                </p>
              </div>

              <div className="pt-10 border-t border-white/5 flex items-center justify-between text-[8px] font-black tracking-[0.5em] text-zinc-800 uppercase">
                <span>WHISPER ENGINE</span>
                <button 
                  onClick={() => navigator.clipboard.writeText(text)}
                  className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl hover:scale-105 transition-all font-black uppercase text-[13px] tracking-widest shadow-lg"
                >
                  நகல்
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AudioToText;
