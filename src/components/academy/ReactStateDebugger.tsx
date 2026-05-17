import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Eye } from 'lucide-react';

export const ReactStateDebugger: React.FC = () => {
  // Simulator State
  const [userName, setUserName] = useState("Kullanıcı");
  const [clickCount, setClickCount] = useState(0);
  const [bgColor, setBgColor] = useState("#db2777"); // pink-600

  // Log Timeline state
  const [timeline, setTimeline] = useState<string[]>([
    "Sistem: React Bileşeni yüklendi (Mount edildi).",
    "Sistem: Başlangıç state'i tanımlandı: { clickCount: 0 }"
  ]);

  const handleStateChange = (type: 'count' | 'name' | 'color', val?: string) => {
    if (type === 'count') {
      const nextCount = clickCount + 1;
      setClickCount(nextCount);
      setTimeline(prev => [
        `Tetikleyici: Sayaca tıklandı!`,
        `State Güncellemesi: clickCount -> ${nextCount}`,
        `Re-render: Bileşen yeni verilerle tekrar çizildi.`,
        ...prev
      ]);
    } else if (type === 'name' && val) {
      setUserName(val);
      setTimeline(prev => [
        `Tetikleyici: İsim input alanı değişti!`,
        `Props İletimi: ChildComponent'e yeni 'userName' props'u iletildi.`,
        `Re-render: Arayüz güncellendi.`,
        ...prev
      ]);
    } else if (type === 'color' && val) {
      setBgColor(val);
      setTimeline(prev => [
        `Tetikleyici: Renk değiştirici seçildi!`,
        `State Güncellemesi: bgColor -> ${val}`,
        `Re-render: CSS stilleri güncellendi.`,
        ...prev
      ]);
    }
  };

  const resetAll = () => {
    setUserName("Kullanıcı");
    setClickCount(0);
    setBgColor("#db2777");
    setTimeline([
      "Sistem: Bileşen sıfırlandı.",
      "Sistem: Başlangıç durumuna (Mount) geri dönüldü."
    ]);
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-6 text-white border border-pink-500/20 shadow-xl flex flex-col h-full min-h-[450px]">
      <h3 className="text-xl font-bold text-pink-400 mb-6 flex items-center gap-2">
        <Settings className="w-6 h-6 animate-spin-slow" /> Canlı State & Props Hata Ayıklayıcısı
      </h3>

      <div className="flex flex-col md:flex-row gap-6 flex-1 mb-6">
        {/* Left Side: Dynamic Playground Area */}
        <div className="flex-1 flex flex-col justify-between bg-slate-950 p-6 rounded-2xl border border-slate-800">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-4">Canlı Render Çıktısı</span>
            
            {/* The Mock Child Component that renders state/props */}
            <motion.div 
              animate={{ backgroundColor: bgColor }}
              className="p-6 rounded-2xl flex flex-col items-center justify-center text-center text-white font-bold h-36"
            >
              <h4 className="text-xl mb-2">Merhaba, {userName}!</h4>
              <p className="text-sm bg-black/20 px-3 py-1 rounded-full">Tıklama Sayısı: {clickCount}</p>
            </motion.div>
          </div>

          {/* Interactive controls that trigger state changes */}
          <div className="space-y-4 mt-6">
            <div>
              <label className="text-xs text-slate-400 block mb-1">İsim Props'unu Değiştir (Parent to Child)</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => handleStateChange('name', e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-sm text-pink-100 focus:outline-none focus:border-pink-500"
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => handleStateChange('count')}
                className="flex-1 bg-pink-500 hover:bg-pink-600 text-white font-bold py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-all"
              >
                Sayaç State Artır
              </button>
              <select
                value={bgColor}
                onChange={(e) => handleStateChange('color', e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-xs text-pink-100 font-bold focus:outline-none focus:border-pink-500"
              >
                <option value="#db2777">Pembe</option>
                <option value="#be123c">Kırmızı</option>
                <option value="#a21caf">Mor</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Side: Timeline Debug Logs */}
        <div className="flex-1 flex flex-col">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2 flex items-center gap-1">
            <Eye className="w-4 h-4 text-pink-400" /> React Yaşam Döngüsü & Render Logları
          </span>
          <div className="flex-1 bg-black/40 border border-slate-800 rounded-2xl p-4 font-mono text-xs text-pink-200/80 overflow-y-auto max-h-[300px] space-y-2">
            <AnimatePresence>
              {timeline.map((log, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`border-l-2 pl-3 ${
                    log.startsWith('State') ? 'border-pink-500 text-pink-300' :
                    log.startsWith('Props') ? 'border-fuchsia-500 text-fuchsia-300' :
                    log.startsWith('Re-render') ? 'border-yellow-500 text-yellow-300' :
                    'border-slate-700 text-slate-400'
                  }`}
                >
                  {log}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <button
        onClick={resetAll}
        className="bg-slate-850 border border-slate-800 hover:bg-slate-800 text-slate-300 font-bold py-2.5 rounded-2xl text-xs uppercase tracking-wider transition-all"
      >
        Debugger'ı Sıfırla
      </button>
    </div>
  );
};
