import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Play, RotateCcw } from 'lucide-react';

export const HookExplanation: React.FC = () => {
  const [count, setCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  // useEffect Demo
  useEffect(() => {
    if (isPlaying) {
      const logMsg = `▶️ useEffect: Oynatılıyor... (Sayaç: ${count})`;
      setLogs(prev => [logMsg, ...prev].slice(0, 5));
      
      const interval = setInterval(() => {
        setCount(c => c + 1);
      }, 1000);
      
      return () => {
        clearInterval(interval);
        setLogs(prev => [`⏹️ useEffect: Temizlik yapıldı.`, ...prev].slice(0, 5));
      };
    }
  }, [isPlaying]); // Sadece isPlaying değiştiğinde tetiklenir

  const handleReset = () => {
    setCount(0);
    setIsPlaying(false);
    setLogs(['🔄 Sıfırlandı']);
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-yellow-100 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
      {/* Tweety Mascot Area */}
      <div className="w-full md:w-1/3 flex flex-col items-center text-center relative z-10">
        <div className="w-40 h-40 mb-4 bg-yellow-50 rounded-full flex items-center justify-center relative overflow-hidden shadow-inner border-4 border-yellow-200">
          <img src="/tweety.png" alt="Eğitmen Tweety" className="w-32 object-contain" />
        </div>
        <div className="bg-yellow-100 text-yellow-800 p-4 rounded-2xl rounded-tl-none relative shadow-md">
          <div className="absolute -top-3 left-6 w-4 h-4 bg-yellow-100 transform rotate-45"></div>
          <p className="text-sm font-semibold mb-1 flex items-center gap-1 justify-center">
            <Lightbulb className="w-4 h-4" /> Hey Orada!
          </p>
          <p className="text-xs">
            "useState" ile veriyi saklarız, "useEffect" ile ise yan etkileri (zamanlayıcı, veri çekme vb.) yönetiriz! Yandaki butona tıkla ve neler olduğunu gör!
          </p>
        </div>
      </div>

      {/* Interactive Demo Area */}
      <div className="w-full md:w-2/3 flex flex-col gap-6 relative z-10">
        <div className="flex flex-col sm:flex-row items-center justify-between bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-center sm:text-left mb-4 sm:mb-0">
            <h4 className="text-2xl font-bold text-slate-800">Sayaç: <span className="text-primary">{count}</span></h4>
            <p className="text-sm text-slate-500">useState(0)</p>
          </div>
          
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsPlaying(!isPlaying)}
              className={`flex items-center gap-2 px-6 py-3 font-bold rounded-xl text-white shadow-md transition-colors ${
                isPlaying ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'
              }`}
            >
              <Play className="w-5 h-5" />
              {isPlaying ? 'Durdur' : 'Başlat'}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReset}
              className="flex items-center justify-center p-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl transition-colors"
              title="Sıfırla"
            >
              <RotateCcw className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Console / Logs */}
        <div className="bg-slate-900 rounded-2xl p-4 shadow-inner font-mono text-xs text-green-400 h-40 overflow-y-auto">
          <div className="text-slate-500 mb-2 border-b border-slate-700 pb-1">{'// useEffect Konsolu'}</div>
          {logs.length === 0 ? (
            <span className="text-slate-600">Henüz bir aksiyon yok...</span>
          ) : (
            <div className="flex flex-col gap-1">
              {logs.map((log, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  {log}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Decorative background */}
      <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
    </div>
  );
};
