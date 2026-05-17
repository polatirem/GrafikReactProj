import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Code2, Layers, Repeat, ArrowLeft, Lightbulb } from 'lucide-react';
import { CodeExample } from '../CodeExample';

interface AcademyScreenProps {
  onBack: () => void;
}

const ACADEMY_SECTIONS = [
  {
    id: 'virtual-dom',
    title: 'React ve Virtual DOM',
    icon: <Layers className="w-5 h-5" />,
    content: (
      <div className="space-y-6">
        <h2 className="text-3xl font-black text-pink-700">React ve Virtual DOM Mantığı</h2>
        <p className="text-lg text-slate-700 leading-relaxed">
          React'in dünyayı değiştiren en büyük yeniliklerinden biri <strong>Virtual DOM</strong> (Sanal DOM) mimarisidir. Geleneksel web uygulamalarında JavaScript ile DOM'a (Belge Nesne Modeli) doğrudan müdahale etmek, özellikle büyük uygulamalarda ciddi performans sorunlarına yol açar. Tarayıcı her DOM değişiminde sayfayı yeniden hesaplamak ve çizmek zorundadır.
        </p>
        <div className="bg-pink-50 p-6 rounded-2xl border border-pink-100">
          <h3 className="font-bold text-pink-800 mb-2 flex items-center gap-2">
            <Lightbulb className="w-5 h-5" /> Virtual DOM Nasıl Çalışır?
          </h3>
          <ul className="list-disc list-inside text-pink-900 space-y-2">
            <li>React, gerçek DOM'un birebir kopyasını hafızada (RAM) sanal olarak tutar.</li>
            <li>Uygulamanızın state'i değiştiğinde, React yepyeni bir Virtual DOM ağacı oluşturur.</li>
            <li>Önceki Virtual DOM ile yeni Virtual DOM'u kıyaslar. Bu işleme <strong>Diffing Algoritması</strong> (veya Reconciliation) denir.</li>
            <li>Sadece değişen kısımları tespit eder ve gerçek DOM'da sadece o küçük parçayı günceller. Mükemmel bir performans!</li>
          </ul>
        </div>
      </div>
    )
  },
  {
    id: 'components-jsx',
    title: 'Bileşen Mimarisi & JSX',
    icon: <Code2 className="w-5 h-5" />,
    content: (
      <div className="space-y-6">
        <h2 className="text-3xl font-black text-pink-700">JSX ve Bileşenler (Components)</h2>
        <p className="text-lg text-slate-700 leading-relaxed">
          <strong>JSX</strong> (JavaScript XML), React'in JavaScript içerisine HTML benzeri yapılar yazmamızı sağlayan sözdizimi uzantısıdır. Arka planda <code>React.createElement()</code> çağrılarına dönüştürülür.
        </p>
        <CodeExample 
          title="JSX Nasıl Çalışır?"
          code={`// Yazdığımız JSX:
const Element = <h1 className="baslik">Merhaba</h1>;

// Arka planda dönüşen saf JavaScript:
const Element = React.createElement(
  'h1',
  { className: 'baslik' },
  'Merhaba'
);`} 
        />
        <p className="text-lg text-slate-700 leading-relaxed mt-4">
          Bileşenler ise uygulamanızı küçük, bağımsız ve yeniden kullanılabilir parçalara bölmenizi sağlar. React dünyasında her şey bir bileşendir! Modern React, <strong>Fonksiyonel Bileşenleri (Functional Components)</strong> standart olarak kabul eder.
        </p>
      </div>
    )
  },
  {
    id: 'state-lifecycle',
    title: 'Yaşam Döngüsü & Hooklar',
    icon: <Repeat className="w-5 h-5" />,
    content: (
      <div className="space-y-6">
        <h2 className="text-3xl font-black text-pink-700">İleri Seviye: Hook'lar (Hooks)</h2>
        <p className="text-lg text-slate-700 leading-relaxed">
          Class bileşenlerinde bulunan karmaşık yaşam döngüsü metodları (componentDidMount, componentDidUpdate), fonksiyonel bileşenlerde <strong>Hook</strong>'lar ile çok daha zarif bir şekilde yönetilir.
        </p>
        
        <h3 className="text-xl font-bold text-slate-800 mt-6">useEffect Derin İnceleme</h3>
        <p className="text-slate-700">
          <code>useEffect</code>, bileşeninizin render edilmesinden sonra çalışacak "yan etkileri" (side effects) yönetir. Veri çekmek, abonelikler oluşturmak veya manuel DOM müdahaleleri yan etkilerdir.
        </p>
        <CodeExample 
          title="useEffect Bağımlılık Dizisi (Dependency Array)"
          code={`useEffect(() => {
  // 1. Mount (Bileşen ekrana ilk geldiğinde çalışır)
  const timer = setInterval(() => console.log('Tiktak'), 1000);

  // 2. Unmount (Temizlik - Cleanup fonksiyonu)
  return () => {
    clearInterval(timer); // Bellek sızıntısını (Memory Leak) önler!
  };
}, []); // <-- Boş dizi, sadece ilk render'da çalışmasını sağlar.`} 
        />
        
        <h3 className="text-xl font-bold text-slate-800 mt-6">Performans Hook'ları: useMemo ve useCallback</h3>
        <p className="text-slate-700">
          React, bir bileşenin State'i veya Props'u değiştiğinde o bileşeni baştan aşağı yeniden çalıştırır (Re-render). Karmaşık hesaplamaları her render'da tekrar yapmamak için <code>useMemo</code>, fonksiyon referanslarını korumak için <code>useCallback</code> kullanılır.
        </p>
      </div>
    )
  }
];

export const AcademyScreen: React.FC<AcademyScreenProps> = ({ onBack }) => {
  const [activeSection, setActiveSection] = useState(ACADEMY_SECTIONS[0].id);

  const content = ACADEMY_SECTIONS.find(s => s.id === activeSection)?.content;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-80 bg-white border-r border-slate-200 flex flex-col shrink-0 lg:h-screen lg:sticky lg:top-0 shadow-lg z-20">
        <div className="p-6 border-b border-pink-100 bg-pink-50/50 flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 bg-white rounded-full text-pink-600 hover:bg-pink-100 shadow-sm transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 font-black text-pink-700 text-xl">
            <BookOpen className="w-6 h-6" />
            React Akademisi
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 ml-2 mt-2">Ders İçerikleri</div>
          {ACADEMY_SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold ${
                activeSection === section.id 
                  ? 'bg-pink-500 text-white shadow-md shadow-pink-500/20' 
                  : 'text-slate-600 hover:bg-pink-50 hover:text-pink-600'
              }`}
            >
              {section.icon}
              <span className="text-left leading-tight">{section.title}</span>
            </button>
          ))}
        </div>
        
        {/* Decorative Mascot in Sidebar */}
        <div className="p-6 mt-auto hidden lg:flex flex-col items-center border-t border-slate-100 bg-gradient-to-t from-pink-50 to-transparent">
          <img src="/tweety.png" alt="Akademi Rehberi" className="w-24 h-24 object-contain opacity-80" />
          <p className="text-xs text-center text-pink-600 font-medium mt-2">React'in derinliklerine hoş geldin!</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-6 md:p-12 lg:p-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100"
            >
              {content}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};
