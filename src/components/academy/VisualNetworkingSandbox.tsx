import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Server, Database, ArrowRight, Play } from 'lucide-react';

export const VisualNetworkingSandbox: React.FC = () => {
  const [step, setStep] = useState(0);
  const [logs, setLogs] = useState<string[]>(["Sistem hazır. İsteği göndermek için 'Simülasyonu Başlat' butonuna basın."]);

  const runSimulation = async () => {
    setStep(1);
    setLogs(prev => [...prev, "1. Tarayıcı: 'reactmacerasi.com' için DNS çözümlemesi istiyor..."]);
    
    await new Promise(r => setTimeout(r, 1500));
    setStep(2);
    setLogs(prev => [...prev, "2. DNS Sunucusu: IP adresi bulundu -> 192.168.1.50"]);
    
    await new Promise(r => setTimeout(r, 1500));
    setStep(3);
    setLogs(prev => [...prev, "3. İstemci: 192.168.1.50 IP adresindeki Web Sunucusuna HTTP GET isteği gönderiyor..."]);
    
    await new Promise(r => setTimeout(r, 1500));
    setStep(4);
    setLogs(prev => [...prev, "4. Web Sunucusu: İstek alındı. HTML/CSS/JS kaynak dosyaları paketleniyor..."]);
    
    await new Promise(r => setTimeout(r, 1500));
    setStep(5);
    setLogs(prev => [...prev, "5. Tamamlandı! Sayfa tarayıcıda başarıyla render edildi! 🎉"]);
  };

  const resetSimulation = () => {
    setStep(0);
    setLogs(["Sistem sıfırlandı. Yeni simülasyon başlatmaya hazır."]);
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-6 text-white border border-pink-500/20 shadow-xl flex flex-col h-full min-h-[450px]">
      <h3 className="text-xl font-bold text-pink-400 mb-6 flex items-center gap-2">
        <Globe className="w-6 h-6 animate-pulse" /> Canlı İnternet Simülatörü
      </h3>

      {/* Interactive Node Map */}
      <div className="flex justify-between items-center bg-slate-850/50 p-6 rounded-2xl border border-slate-800 mb-6 flex-1">
        {/* Client Node */}
        <motion.div 
          animate={step === 1 || step === 3 ? { scale: 1.1, borderColor: '#ec4899' } : { scale: 1 }}
          className="flex flex-col items-center p-4 bg-slate-800 border-2 border-slate-700 rounded-2xl w-24 h-24 justify-center"
        >
          <Globe className="w-8 h-8 text-pink-400" />
          <span className="text-xs font-semibold mt-1">İstemci</span>
        </motion.div>

        <ArrowRight className={`w-6 h-6 ${step === 1 || step === 3 ? 'text-pink-500 animate-bounce' : 'text-slate-600'}`} />

        {/* DNS Node */}
        <motion.div 
          animate={step === 2 ? { scale: 1.1, borderColor: '#ec4899' } : { scale: 1 }}
          className="flex flex-col items-center p-4 bg-slate-800 border-2 border-slate-700 rounded-2xl w-24 h-24 justify-center"
        >
          <Database className="w-8 h-8 text-fuchsia-400" />
          <span className="text-xs font-semibold mt-1">DNS</span>
        </motion.div>

        <ArrowRight className={`w-6 h-6 ${step === 2 || step === 4 ? 'text-pink-500 animate-bounce' : 'text-slate-600'}`} />

        {/* Web Server Node */}
        <motion.div 
          animate={step === 4 ? { scale: 1.1, borderColor: '#ec4899' } : { scale: 1 }}
          className="flex flex-col items-center p-4 bg-slate-800 border-2 border-slate-700 rounded-2xl w-24 h-24 justify-center"
        >
          <Server className="w-8 h-8 text-rose-400" />
          <span className="text-xs font-semibold mt-1">Sunucu</span>
        </motion.div>
      </div>

      {/* Terminal Logs */}
      <div className="bg-black/40 border border-slate-800 rounded-2xl p-4 font-mono text-xs text-pink-200/80 mb-6 h-36 overflow-y-auto space-y-1">
        {logs.map((log, i) => (
          <div key={i} className="flex gap-2 items-start">
            <span className="text-pink-500 font-bold">&gt;</span>
            <span>{log}</span>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          disabled={step > 0 && step < 5}
          onClick={runSimulation}
          className="flex-1 flex items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 disabled:bg-slate-750 text-white font-bold py-3 px-6 rounded-2xl shadow-lg shadow-pink-500/20 transition-all uppercase tracking-wider text-sm"
        >
          <Play className="w-4 h-4 fill-current" />
          Simülasyonu Başlat
        </button>
        <button
          onClick={resetSimulation}
          className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-bold py-3 px-6 rounded-2xl transition-all uppercase tracking-wider text-sm"
        >
          Sıfırla
        </button>
      </div>
    </div>
  );
};
