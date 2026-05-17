import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, GraduationCap, BookOpen, Code2, Zap, ChevronDown, ChevronUp, CheckCircle } from 'lucide-react';
import { BTK_CURRICULUM } from '../../data/btkCurriculum';
import type { Module, Lesson } from '../../data/btkCurriculum';
import { VirtualDomSandbox } from '../academy/VirtualDomSandbox';
import { LiveHtmlCssEditor } from '../academy/LiveHtmlCssEditor';
import { ReactStateDebugger } from '../academy/ReactStateDebugger';

interface Props { onBack: () => void; }

type Tab = 'theory' | 'code' | 'playground';

const CODE_EXAMPLES: Record<string, string> = {
  '1-1': `// React bileşeni nasıl yazılır?
import React from 'react';

// Fonksiyonel Bileşen (Modern React)
function Merhaba() {
  return (
    <div>
      <h1>Merhaba, React! 👋</h1>
      <p>Bu bir React bileşenidir.</p>
    </div>
  );
}

export default Merhaba;`,
  '2-1': `// Virtual DOM Süreci
// 1. State değişimi
const [sayi, setSayi] = useState(0);

// 2. React yeni Virtual DOM oluşturur
// 3. Diffing: Eski vs Yeni karşılaştırır
// 4. Sadece değişen kısmı günceller

function Sayac() {
  const [sayi, setSayi] = useState(0);
  return (
    <div>
      {/* React sadece bu sayıyı günceller */}
      <h2>{sayi}</h2>
      <button onClick={() => setSayi(s => s + 1)}>
        Artır
      </button>
    </div>
  );
}`,
  '3-1': `// JSX Kuralları
function BilesenOrnek() {
  const isim = "React";
  const aktif = true;

  return (
    // 1. Tek kök eleman
    <div className="kutu">  {/* class değil className */}
      
      {/* 2. {} ile JS ifadesi */}
      <h1>Merhaba {isim}!</h1>
      
      {/* 3. Koşullu render */}
      {aktif && <span>Aktif ✅</span>}
      
      {/* 4. Self-closing etiketler */}
      <img src="/logo.png" alt="logo" />
      <br />
      
      {/* 5. camelCase olaylar */}
      <button onClick={() => alert('Tıklandı!')}>
        Tıkla
      </button>
    </div>
  );
}`,
  '4-1': `// Props Kullanımı
interface KartiProps {
  baslik: string;
  aciklama: string;
  renk?: string;  // opsiyonel prop
}

// Child bileşen props alır
function Kart({ baslik, aciklama, renk = "pink" }: KartiProps) {
  return (
    <div style={{ borderColor: renk }}>
      <h3>{baslik}</h3>
      <p>{aciklama}</p>
    </div>
  );
}

// Parent bileşen props gönderir
function App() {
  return (
    <Kart
      baslik="React Props"
      aciklama="Veri üstten alta akar"
      renk="fuchsia"
    />
  );
}`,
  '5-1': `// useState Hook Kullanımı
import { useState } from 'react';

function Sayac() {
  // [değer, setterFonksiyon] = useState(başlangıç)
  const [sayi, setSayi] = useState(0);
  const [isim, setIsim] = useState("React");

  // ❌ YANLIŞ - direkt değiştirme
  // sayi = sayi + 1;

  // ✅ DOĞRU - setter kullan
  const artir = () => setSayi(prev => prev + 1);
  const azalt = () => setSayi(prev => prev - 1);

  return (
    <div>
      <h2>{sayi}</h2>
      <button onClick={artir}>+</button>
      <button onClick={azalt}>-</button>
      <input
        value={isim}
        onChange={e => setIsim(e.target.value)}
      />
    </div>
  );
}`,
  '6-1': `// useState Hook Kullanımı
import { useState } from 'react';

function Sayac() {
  // [değer, setterFonksiyon] = useState(başlangıç)
  const [sayi, setSayi] = useState(0);
  const [isim, setIsim] = useState("React");

  // ❌ YANLIŞ - direkt değiştirme
  // sayi = sayi + 1;

  // ✅ DOĞRU - setter kullan
  const artir = () => setSayi(prev => prev + 1);

  return (
    <div>
      <h2>{sayi}</h2>
      <button onClick={artir}>+</button>
      <input
        value={isim}
        onChange={e => setIsim(e.target.value)}
      />
    </div>
  );
}`,
  '7-1': `// useEffect Kullanımı
import { useState, useEffect } from 'react';

function VeriCek() {
  const [veri, setVeri] = useState(null);

  // [] = sadece mount'ta bir kez çalışır
  useEffect(() => {
    fetch('/api/veri')
      .then(r => r.json())
      .then(d => setVeri(d));

    // Cleanup fonksiyonu
    return () => {
      console.log('Bileşen kaldırıldı');
    };
  }, []); // bağımlılık dizisi

  // [deger] = deger değişince çalışır
  const [id, setId] = useState(1);
  useEffect(() => {
    fetch(\`/api/\${id}\`).then(/* ... */);
  }, [id]); // id değişince tekrar çalışır

  return <div>{JSON.stringify(veri)}</div>;
}`,
  '8-1': `// Listeler ve Key
function UrunListesi() {
  const urunler = [
    { id: 1, isim: 'React', fiyat: 0 },
    { id: 2, isim: 'TypeScript', fiyat: 0 },
    { id: 3, isim: 'Vite', fiyat: 0 },
  ];

  return (
    <ul>
      {urunler.map(urun => (
        // key prop zorunlu ve benzersiz olmalı!
        <li key={urun.id}>
          {urun.isim} - {urun.fiyat}₺
        </li>
      ))}
    </ul>
  );
}`,
  '9-1': `// useMemo ve useCallback
import { useMemo, useCallback } from 'react';

function Optimized({ liste, onTikla }) {
  // useMemo: Değeri önbelleğe alır
  const toplam = useMemo(() => {
    console.log('Hesaplanıyor...');
    return liste.reduce((t, n) => t + n, 0);
  }, [liste]); // sadece liste değişince hesapla

  // useCallback: Fonksiyonu önbelleğe alır
  const handleTikla = useCallback(() => {
    onTikla(toplam);
  }, [onTikla, toplam]); // bağımlılıklar değişince yenile

  return (
    <div>
      <p>Toplam: {toplam}</p>
      <button onClick={handleTikla}>Tıkla</button>
    </div>
  );
}`,
  '10-1': `// Context API
import { createContext, useContext, useState } from 'react';

// 1. Context oluştur
const TemaContext = createContext({ tema: 'light', degistir: () => {} });

// 2. Provider ile sar
function App() {
  const [tema, setTema] = useState('light');
  return (
    <TemaContext.Provider value={{ tema, degistir: setTema }}>
      <AnaLayout />
    </TemaContext.Provider>
  );
}

// 3. Herhangi bir alt bileşende kullan
function DerinBilesen() {
  // Prop drilling yok! Direkt erişim
  const { tema, degistir } = useContext(TemaContext);
  return (
    <button onClick={() => degistir('dark')}>
      Şu an: {tema}
    </button>
  );
}`,
  '11-1': `// useReducer - Karmaşık State
import { useReducer } from 'react';

type Eylem =
  | { type: 'ARTIR' }
  | { type: 'AZALT' }
  | { type: 'SIFIRLA' };

function reducer(state: number, eylem: Eylem) {
  switch (eylem.type) {
    case 'ARTIR':  return state + 1;
    case 'AZALT':  return state - 1;
    case 'SIFIRLA': return 0;
    default: return state;
  }
}

function Sayac() {
  const [sayi, dispatch] = useReducer(reducer, 0);
  return (
    <div>
      <p>{sayi}</p>
      <button onClick={() => dispatch({ type: 'ARTIR' })}>+</button>
      <button onClick={() => dispatch({ type: 'AZALT' })}>-</button>
      <button onClick={() => dispatch({ type: 'SIFIRLA' })}>Sıfırla</button>
    </div>
  );
}`,
  '12-1': `// React Router v6
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Ana Sayfa</Link>
        <Link to="/hakkinda">Hakkında</Link>
        <Link to="/urun/1">Ürün 1</Link>
      </nav>

      <Routes>
        <Route path="/" element={<AnaSayfa />} />
        <Route path="/hakkinda" element={<Hakkinda />} />
        <Route path="/urun/:id" element={<UrunDetay />} />
        <Route path="*" element={<Bulunamadi />} />
      </Routes>
    </BrowserRouter>
  );
}

function UrunDetay() {
  const { id } = useParams(); // URL param'ı al
  return <h1>Ürün #{id}</h1>;
}`
};

export const BTKDashboard: React.FC<Props> = ({ onBack }) => {
  const [expandedModule, setExpandedModule] = useState<number | null>(1);
  const [activeLesson, setActiveLesson] = useState<Lesson>(BTK_CURRICULUM[0].lessons[0]);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [userXp, setUserXp] = useState(0);
  const [activeTab, setActiveTab] = useState<Tab>('theory');

  const markComplete = (id: string) => {
    if (!completedLessons.includes(id)) {
      setCompletedLessons(p => [...p, id]);
      setUserXp(x => x + 10);
    }
  };

  const codeExample = CODE_EXAMPLES[activeLesson.id];
  const hasPlayground = ['networking', 'html-css', 'react-state'].includes(activeLesson.playgroundType);

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'theory',     label: 'Teori',    icon: <BookOpen className="w-4 h-4" /> },
    { id: 'code',       label: 'Kod',      icon: <Code2 className="w-4 h-4" /> },
    ...(hasPlayground ? [{ id: 'playground' as Tab, label: 'Uygula', icon: <Zap className="w-4 h-4" /> }] : []),
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">

      {/* Header */}
      <header className="bg-white border-b border-pink-100 px-6 py-3 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 bg-pink-50 hover:bg-pink-100 rounded-full text-pink-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-pink-500 to-fuchsia-600 text-white p-2 rounded-xl shadow-md shadow-pink-500/20">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-black text-pink-900 text-base leading-none">Akademi Portalı</h1>
              <span className="text-[11px] text-pink-400 font-bold">A'dan Z'ye React Eğitimi</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-gradient-to-r from-pink-50 to-fuchsia-50 px-4 py-2 rounded-full border border-pink-200 shadow-sm">
          <Zap className="w-4 h-4 text-fuchsia-500" />
          <span className="font-black text-fuchsia-700">{userXp} XP</span>
          <span className="text-slate-400 text-xs">· {completedLessons.length} / 12</span>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">

        {/* Sidebar */}
        <aside className="w-80 bg-white border-r border-slate-200 overflow-y-auto lg:h-[calc(100vh-57px)] shrink-0">
          <div className="p-4 border-b border-slate-100">
            <div className="flex justify-between text-xs text-slate-500 mb-2">
              <span className="font-bold">React Müfredatı</span>
              <span className="font-bold text-pink-600">{completedLessons.length}/12</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-pink-500 to-fuchsia-500 rounded-full"
                animate={{ width: `${(completedLessons.length / 12) * 100}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>

          <div className="p-2 space-y-1">
            {BTK_CURRICULUM.map((mod: Module) => {
              const isExpanded = expandedModule === mod.id;
              const doneCount = mod.lessons.filter(l => completedLessons.includes(l.id)).length;

              return (
                <div key={mod.id} className="rounded-2xl overflow-hidden border border-slate-100">
                  <button
                    onClick={() => setExpandedModule(isExpanded ? null : mod.id)}
                    className="w-full flex items-center justify-between p-3 hover:bg-slate-50 transition-colors"
                  >
                    <div className="text-left">
                      <p className="font-extrabold text-slate-800 text-sm">{mod.title}</p>
                      <p className="text-[10px] font-bold text-pink-400 mt-0.5">{doneCount}/{mod.lessons.length} tamamlandı</p>
                    </div>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="overflow-hidden border-t border-slate-100 bg-slate-50/50"
                      >
                        <div className="p-2 space-y-1">
                          {mod.lessons.map((lesson: Lesson) => {
                            const isActive = activeLesson.id === lesson.id;
                            const isDone = completedLessons.includes(lesson.id);
                            return (
                              <button
                                key={lesson.id}
                                onClick={() => { setActiveLesson(lesson); setActiveTab('theory'); }}
                                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                                  isActive ? 'bg-pink-500 text-white shadow-md' : 'text-slate-600 hover:bg-pink-50 hover:text-pink-600'
                                }`}
                              >
                                <span className="text-left">{lesson.title}</span>
                                {isDone && <CheckCircle className={`w-3.5 h-3.5 shrink-0 ml-2 ${isActive ? 'text-white' : 'text-green-500'}`} />}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto lg:h-[calc(100vh-57px)]">

          {/* Lesson Header */}
          <div className="bg-white border-b border-slate-100 px-8 pt-8 pb-0">
            <div className="flex items-center gap-2 text-xs font-black text-pink-500 uppercase tracking-widest mb-3">
              <BookOpen className="w-3.5 h-3.5" /> Eğitim İçeriği
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-5">{activeLesson.title}</h2>

            {/* Tab Bar */}
            <div className="flex gap-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-5 py-2.5 rounded-t-xl font-black text-sm transition-all border-b-2 ${
                    activeTab === tab.id
                      ? 'bg-white border-pink-500 text-pink-600'
                      : 'border-transparent text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeLesson.id}-${activeTab}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="p-8"
            >

              {activeTab === 'theory' && (
                <div className="max-w-3xl">
                  <div
                    className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4"
                    dangerouslySetInnerHTML={{ __html: activeLesson.content }}
                  />
                  <div className="border-t border-slate-100 pt-6 mt-8">
                    <button
                      onClick={() => markComplete(activeLesson.id)}
                      className={`w-full py-3.5 rounded-2xl font-black uppercase tracking-wider text-sm shadow-lg transition-all ${
                        completedLessons.includes(activeLesson.id)
                          ? 'bg-green-500 text-white shadow-green-500/20'
                          : 'bg-pink-500 hover:bg-pink-600 text-white shadow-pink-500/20'
                      }`}
                    >
                      {completedLessons.includes(activeLesson.id) ? '✅ Tamamlandı' : 'Konuyu Tamamladım (+10 XP)'}
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'code' && (
                <div className="max-w-3xl space-y-4">
                  <div className="bg-slate-900 rounded-3xl overflow-hidden border border-pink-500/10 shadow-xl">
                    <div className="flex items-center gap-2 px-5 py-3 border-b border-slate-800">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                      <span className="ml-2 text-slate-400 text-xs font-mono">
                        {activeLesson.title.replace(/\d+\.\d+_/, '')}.tsx
                      </span>
                    </div>
                    <pre className="p-6 text-sm font-mono text-pink-100/90 overflow-x-auto leading-relaxed">
                      <code>{codeExample ?? '// Bu ders için kod örneği yakında eklenecek...'}</code>
                    </pre>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
                    <p className="font-black text-amber-800 text-sm mb-1">💡 Önemli Not</p>
                    <p className="text-amber-700 text-sm">Yukarıdaki kodu kendi editörünüzde deneyin. Değişkenleri, prop isimlerini değiştirerek nasıl çalıştığını gözlemleyin.</p>
                  </div>
                  <button
                    onClick={() => markComplete(activeLesson.id)}
                    className={`w-full py-3.5 rounded-2xl font-black uppercase tracking-wider text-sm shadow-lg transition-all ${
                      completedLessons.includes(activeLesson.id)
                        ? 'bg-green-500 text-white shadow-green-500/20'
                        : 'bg-pink-500 hover:bg-pink-600 text-white shadow-pink-500/20'
                    }`}
                  >
                    {completedLessons.includes(activeLesson.id) ? '✅ Tamamlandı' : 'Konuyu Tamamladım (+10 XP)'}
                  </button>
                </div>
              )}

              {activeTab === 'playground' && (
                <div className="max-w-3xl">
                  {activeLesson.playgroundType === 'networking' && <VirtualDomSandbox />}
                  {activeLesson.playgroundType === 'html-css' && (
                    <LiveHtmlCssEditor
                      initialCode={activeLesson.challenge?.initialCode}
                      expectedOutput={activeLesson.challenge?.expectedOutput}
                      instruction={activeLesson.challenge?.instruction}
                      onSuccess={() => markComplete(activeLesson.id)}
                    />
                  )}
                  {activeLesson.playgroundType === 'react-state' && <ReactStateDebugger />}
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
