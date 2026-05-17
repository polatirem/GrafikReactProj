import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Cpu, Play, RefreshCw, Eye } from 'lucide-react';

export const VirtualDomSandbox: React.FC = () => {
  const [step, setStep] = useState(0);
  const [logs, setLogs] = useState<string[]>(["Virtual DOM Simülatörü hazır. Simülasyonu başlatın."]);

  const runSimulation = async () => {
    setStep(1);
    setLogs(prev => [...prev, "1. Tetikleyici: Kullanıcı buton tıkladı -> State güncellendi."]);
    
    await new Promise(r => setTimeout(r, 1200));
    setStep(2);
    setLogs(prev => [...prev, "2. Arama: React, yeni verilerle yeni bir Sanal (Virtual) DOM ağacı oluşturuyor..."]);
    
    await new Promise(r => setTimeout(r, 1200));
    setStep(3);
    setLogs(prev => [...prev, "3. Diffing Algoritması: Eski Virtual DOM ile Yeni Virtual DOM düğümleri karşılaştırılıyor..."]);
    
    await new Promise(r => setTimeout(r, 1200));
    setStep(4);
    setLogs(prev => [...prev, "4. Minimum Yama (Patch): Sadece değişen düğüm (örneğin sayaç sayısı) tespit edildi."]);
    
    await new Promise(r => setTimeout(r, 1200));
    setStep(5);
    setLogs(prev => [...prev, "5. Paint (Çizim): Gerçek tarayıcı DOM'una sadece değişen kısım yansıtıldı! 🎉"]);
  };

  const resetSimulation = () => {
    setStep(0);
    setLogs(["Sistem sıfırlandı. Yeni simülasyon başlatmaya hazır."]);
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-6 text-white border border-pink-500/20 shadow-xl flex flex-col h-full min-h-[450px]">
      <h3 className="text-xl font-bold text-pink-400 mb-6 flex items-center gap-2">
        <Layers className="w-6 h-6 animate-pulse" /> Virtual DOM & Diffing Simülatörü
      </h3>

      {/* Interactive Node Map */}
      <div className="flex justify-between items-center bg-slate-850/50 p-6 rounded-2xl border border-slate-800 mb-6 flex-1">
        {/* State Node */}
        <motion.div 
          animate={step === 1 ? { scale: 1.1, borderColor: '#ec4899' } : { scale: 1 }}
          className="flex flex-col items-center p-4 bg-slate-800 border-2 border-slate-700 rounded-2xl w-24 h-24 justify-center"
        >
          <Cpu className="w-8 h-8 text-pink-400" />
          <span className="text-[10px] font-semibold mt-1">State Değişimi</span>
        </motion.div>

        {/* Virtual DOM Node */}
        <motion.div 
          animate={step === 2 || step === 3 ? { scale: 1.1, borderColor: '#d946ef' } : { scale: 1 }}
          className="flex flex-col items-center p-4 bg-slate-800 border-2 border-slate-700 rounded-2xl w-24 h-24 justify-center"
        >
          <Layers className="w-8 h-8 text-fuchsia-400" />
          <span className="text-[10px] font-semibold mt-1">Virtual DOM</span>
        </motion.div>

        {/* Actual DOM Node */}
        <motion.div 
          animate={step === 5 ? { scale: 1.1, borderColor: '#f43f5e' } : { scale: 1 }}
          className="flex flex-col items-center p-4 bg-slate-800 border-2 border-slate-700 rounded-2xl w-24 h-24 justify-center"
        >
          <Eye className="w-8 h-8 text-rose-400" />
          <span className="text-[10px] font-semibold mt-1">Gerçek DOM</span>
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
          Diffing Başlat
        </button>
        <button
          onClick={resetSimulation}
          className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-bold py-3 px-6 rounded-2xl transition-all uppercase tracking-wider text-sm flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Sıfırla
        </button>
      </div>
    </div>
  );
};
