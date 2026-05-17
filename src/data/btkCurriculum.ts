export interface Lesson {
  id: string;
  title: string;
  content: string;
  playgroundType: 'networking' | 'html-css' | 'js-console' | 'react-state' | 'static';
  challenge?: { instruction: string; initialCode?: string; expectedOutput?: string; };
}
export interface Module { id: number; title: string; lessons: Lesson[]; }

const tip = (title: string, body: string) =>
  `<div class="bg-pink-50 border-l-4 border-pink-500 p-4 my-4 rounded-r-2xl"><strong class="text-pink-800">💡 ${title}</strong><p class="text-pink-900 text-sm mt-1">${body}</p></div>`;

const warn = (body: string) =>
  `<div class="bg-red-50 border border-red-200 p-4 my-4 rounded-2xl text-red-800 text-sm"><strong>🚨 Dikkat:</strong> ${body}</div>`;

const section = (title: string, body: string) =>
  `<h4 class="text-xl font-extrabold text-pink-700 mt-6 mb-2">${title}</h4>${body}`;

const ul = (items: string[]) =>
  `<ul class="list-disc ml-6 space-y-2 text-slate-700">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;

const p = (text: string) => `<p class="text-slate-700 leading-relaxed">${text}</p>`;

export const BTK_CURRICULUM: Module[] = [
  {
    id: 1,
    title: '1. React Giriş & Kurulum',
    lessons: [{
      id: '1-1',
      title: '1.1_React Nedir?',
      content: p('React, Meta (Facebook) tarafından 2013 yılında açık kaynak olarak yayımlanan <strong>bildirimsel (declarative), bileşen tabanlı (component-based)</strong> bir JavaScript UI kütüphanesidir. Angular veya Vue gibi tam çerçeve (framework) değil, yalnızca arayüz katmanına odaklanan bir kütüphanedir.') +
        section('Declarative vs Imperative', p('<strong>Imperative (Zorunlayıcı):</strong> "Elemanı bul → sınıfını değiştir → metni güncelle" gibi adım adım talimat verirsiniz. <strong>Declarative (Bildirimsel):</strong> React\'e sadece "bu veri ile arayüz şöyle görünmeli" dersiniz; nasıl yapacağını React halleder.')) +
        section('Single Page Application (SPA)', p('React uygulamaları tek bir HTML dosyası yükler. Sayfalar arası geçişlerde sunucudan yeni HTML istenmez; JavaScript devreye girerek sadece değişen bileşenler yeniden çizilir. Sonuç: Uygulama gibi hissettiren, son derece hızlı web siteleri.')) +
        ul(['<strong>Component Tabanlı:</strong> UI küçük, yeniden kullanılabilir parçalara bölünür.', '<strong>Sanal DOM:</strong> Performans için bellekte hafif bir DOM kopyası tutulur.', '<strong>Ekosistem:</strong> React Router, Redux, Zustand, React Query gibi güçlü araçlar.']) +
        tip('Neden React?', 'LinkedIn, Airbnb, Netflix, Meta gibi devlerin tercihidir. İş piyasasında en çok aranan frontend becerisidir.'),
      playgroundType: 'static'
    }]
  },
  {
    id: 2,
    title: '2. Virtual DOM & Render',
    lessons: [{
      id: '2-1',
      title: '2.1_Virtual DOM ve Diffing Algoritması',
      content: p('Geleneksel tarayıcı DOM\'u pahalı bir yapıdır. Her güncelleme <strong>Layout → Paint → Composite</strong> aşamalarını tetikler. React bu sorunu Virtual DOM ile çözer.') +
        section('Reconciliation Süreci', ul(['<strong>1. Render:</strong> State değişince React yeni bir Virtual DOM ağacı oluşturur.', '<strong>2. Diffing:</strong> Eski ve yeni Virtual DOM ağacı düğüm düğüm karşılaştırılır.', '<strong>3. Patch:</strong> Sadece farklı düğümler gerçek DOM\'a yazılır.', '<strong>4. Paint:</strong> Tarayıcı yalnızca değişen pikselleri yeniden çizer.'])) +
        section('React Fiber (React 16+)', p('React\'in yeni reconciliation motoru. Render işini küçük birimlere böler, öncelik sıralaması yapar. Bu sayede animasyonlar ve kullanıcı etkileşimleri büyük render işleri sırasında bile akıcı kalır.')) +
        tip('Performans İpucu', 'key prop\'u Diffing algoritmasının liste elemanlarını doğru eşleştirmesini sağlar. Eksik veya index tabanlı key performans sorunlarına yol açar.') +
        warn('State\'i doğrudan değiştirmeyin (obj.prop = value). React bu değişimi algılayamaz ve re-render tetiklemez.'),
      playgroundType: 'networking'
    }]
  },
  {
    id: 3,
    title: '3. JSX Sözdizimi',
    lessons: [{
      id: '3-1',
      title: '3.1_JSX Derinlemesine',
      content: p('JSX (JavaScript XML), JavaScript dosyaları içine HTML benzeri yapı yazmamızı sağlayan bir sözdizimi uzantısıdır. Tarayıcı JSX\'i doğrudan anlamaz; Babel arka planda her JSX ifadesini <code>React.createElement()</code> çağrısına dönüştürür.') +
        section('JSX\'in Altın Kuralları', ul([
          '<strong>Tek Kök Eleman:</strong> Return ifadesi tek bir kapsayıcı içermelidir. Birden fazla eleman için <code>&lt;&gt;...&lt;/&gt;</code> Fragment kullanın.',
          '<strong>className:</strong> HTML\'deki <code>class</code> yerine <code>className</code> yazılır.',
          '<strong>camelCase Olaylar:</strong> <code>onclick</code> → <code>onClick</code>, <code>onchange</code> → <code>onChange</code>.',
          '<strong>Self-closing:</strong> <code>&lt;img /&gt;</code>, <code>&lt;br /&gt;</code>, <code>&lt;input /&gt;</code> mutlaka kapatılır.',
          '<strong>JS İfadeleri:</strong> Değişken, fonksiyon, ternary için <code>{}</code> süslü parantez kullanılır.',
        ])) +
        section('Koşullu Render Teknikleri', ul([
          '<strong>&& (AND):</strong> <code>{kosul && &lt;Eleman /&gt;}</code> — kosul true ise göster.',
          '<strong>Ternary:</strong> <code>{kosul ? &lt;A /&gt; : &lt;B /&gt;}</code> — iki seçenek.',
          '<strong>Değişken:</strong> JSX\'i bir değişkene atayıp render edin.',
        ])) +
        tip('Babel Playground', 'babeljs.io/repl adresinde JSX yazın ve React.createElement\'e nasıl dönüştüğünü canlı görün.'),
      playgroundType: 'html-css',
      challenge: { instruction: 'Bir <h1> başlığı yazın: <h1>Merhaba HTML5!</h1>', initialCode: '', expectedOutput: '<h1>Merhaba HTML5!</h1>' }
    }]
  },
  {
    id: 4,
    title: '4. Components (Bileşenler)',
    lessons: [{
      id: '4-1',
      title: '4.1_Bileşen Tasarımı ve Kompozisyon',
      content: p('React\'te her UI parçası bağımsız, yeniden kullanılabilir bir <strong>Component (Bileşen)</strong>dir. Modern React\'te bileşenler sade JavaScript fonksiyonlarıdır ve JSX döndürürler.') +
        section('İyi Bileşen Tasarımı Prensipleri', ul([
          '<strong>Single Responsibility:</strong> Her bileşen yalnızca bir işi yapmalıdır.',
          '<strong>Reusability:</strong> Prop\'larla özelleştirilebilir, farklı yerlerde kullanılabilir olmalıdır.',
          '<strong>Composition:</strong> Büyük bileşenler küçük bileşenlerin birleşiminden oluşur.',
          '<strong>Atomic Design:</strong> Atoms → Molecules → Organisms → Templates → Pages hiyerarşisi.',
        ])) +
        section('Bileşen İsimlendirme', p('React bileşenleri <strong>PascalCase</strong> ile isimlendirilir (örn: <code>KullaniciBilgisi</code>). Küçük harfle başlayan etiketler HTML etiketi olarak yorumlanır.')) +
        warn('Bileşenin içinde başka bir bileşen tanımlamayın. Bu her render\'da yeni bir tip oluşturur ve state sıfırlanır.'),
      playgroundType: 'static'
    }]
  },
  {
    id: 5,
    title: '5. Props',
    lessons: [{
      id: '5-1',
      title: '5.1_Props ve Veri Akışı',
      content: p('Props (Properties), üst bileşenin alt bileşene ilettiği parametrelerdir. React\'te veri akışı <strong>tek yönlüdür (unidirectional)</strong> — her zaman Parent\'tan Child\'a akar.') +
        section('Props\'un Temel Özellikleri', ul([
          '<strong>Read-Only (Salt Okunur):</strong> Child bileşen aldığı props\'u doğrudan değiştiremez.',
          '<strong>Her Türde Değer:</strong> String, number, boolean, obje, dizi, fonksiyon, JSX gönderilebilir.',
          '<strong>Default Props:</strong> <code>function Btn({ renk = "pink" })</code> şeklinde varsayılan değer.',
          '<strong>children:</strong> Bileşenin JSX içeriğine erişmek için özel bir prop.',
        ])) +
        section('Prop Drilling Problemi', p('Veriyi A → B → C → D gibi birçok ara bileşenden geçirmek zorunda kalmak <strong>Prop Drilling</strong> olarak adlandırılır. Çözüm için <strong>Context API</strong> veya <strong>Zustand/Redux</strong> gibi state yönetim araçları kullanılır.')) +
        tip('TypeScript İpucu', 'Props\'ları interface ile tanımlayın: <code>interface Props { isim: string; yas?: number; }</code> — Opsiyonel proplar ? ile belirtilir.'),
      playgroundType: 'react-state'
    }]
  },
  {
    id: 6,
    title: '6. State (useState)',
    lessons: [{
      id: '6-1',
      title: '6.1_useState ve Re-render Döngüsü',
      content: p('<strong>State</strong>, bir bileşenin zaman içinde değişebilen ve güncellendiğinde arayüzü yeniden çizen dahili verisidir. Props dışarıdan gelirken, state içeride doğar.') +
        section('useState Anatomisi', p('<code>const [deger, setDeger] = useState(baslangic)</code><br/>• <strong>deger:</strong> O anki state değeri.<br/>• <strong>setDeger:</strong> State\'i güncelleyen fonksiyon.<br/>• <strong>baslangic:</strong> İlk render\'daki başlangıç değeri.')) +
        section('State Güncelleme Kuralları', ul([
          'State\'i <strong>asla direkt değiştirmeyin</strong>: <code>sayi++</code> ❌',
          'Her zaman setter kullanın: <code>setSayi(prev => prev + 1)</code> ✅',
          'Önceki state\'e dayalı güncellemelerde <strong>functional update</strong> kullanın.',
          'Obje state\'ini güncellerken spread operatörü ile diğer alanları koruyun.',
        ])) +
        section('Batching (Toplu İşlem)', p('React 18 ile birlikte birden fazla setState çağrısı tek bir re-render\'da toplu işlenir (automatic batching). Bu performansı önemli ölçüde artırır.')) +
        warn('setState asenkrondur. Güncelleme hemen gerçekleşmez; React sonraki render döngüsünde uygular.'),
      playgroundType: 'react-state'
    }]
  },
  {
    id: 7,
    title: '7. useEffect & Yan Etkiler',
    lessons: [{
      id: '7-1',
      title: '7.1_useEffect ve Yaşam Döngüsü',
      content: p('API\'den veri çekme, timer kurma, DOM manipülasyonu gibi işlemler <strong>Yan Etki (Side Effect)</strong>tir. useEffect hook\'u bu etkileri bileşenin yaşam döngüsüne bağlar.') +
        section('Bağımlılık Dizisi Senaryoları', ul([
          '<code>useEffect(() => {}, [])</code> → Sadece mount\'ta (componentDidMount)',
          '<code>useEffect(() => {}, [dep])</code> → dep değiştiğinde',
          '<code>useEffect(() => {})</code> → Her render\'da',
          '<code>return () => cleanup()</code> → Unmount\'ta (componentWillUnmount)',
        ])) +
        section('Bellek Sızıntısı (Memory Leak)', p('Bileşen unmount olduğunda hala çalışan timer, subscription veya event listener kalmışsa bellek sızıntısı oluşur. Cleanup fonksiyonu ile temizlenmelidir.')) +
        section('async/await ile useEffect', p('useEffect callback\'i async olamaz. Bunun yerine içinde async fonksiyon tanımlayıp çağırın: <code>useEffect(() => { async function fetchData() {...} fetchData(); }, []);</code>')) +
        tip('ESLint Kuralı', 'eslint-plugin-react-hooks paketi, eksik bağımlılıkları otomatik uyarır. Her zaman kullanın!'),
      playgroundType: 'static'
    }]
  },
  {
    id: 8,
    title: '8. Listeler & Keys',
    lessons: [{
      id: '8-1',
      title: '8.1_Dinamik Listeler ve Key Prop',
      content: p('React\'te dinamik veri listelerini render etmek için standart JavaScript <code>Array.map()</code> metodu kullanılır. Her liste elemanına benzersiz <code>key</code> prop\'u verilmesi zorunludur.') +
        section('Neden key Gerekli?', p('Diffing algoritması, liste elemanları güncellendiğinde hangisinin eklendiğini, silindiğini veya taşındığını anlamak için <code>key</code>\'e bakar. Key olmadan React tüm listeyi yeniden render edebilir.')) +
        section('İyi ve Kötü Key Kullanımı', ul([
          '✅ <strong>İyi:</strong> Veritabanı ID\'si: <code>key={urun.id}</code>',
          '✅ <strong>İyi:</strong> Benzersiz slug: <code>key={makale.slug}</code>',
          '❌ <strong>Kötü:</strong> Array index: <code>key={index}</code> — Sıralama değişince sorun çıkarır.',
          '❌ <strong>Kötü:</strong> Math.random(): Her render\'da farklı key üretilir.',
        ])) +
        tip('Filter & Sort', 'Listeyi render öncesinde .filter() ve .sort() ile işleyebilirsiniz. Bu işlemleri useMemo içine alarak gereksiz hesaplamayı önleyin.'),
      playgroundType: 'static'
    }]
  },
  {
    id: 9,
    title: '9. Performans Optimizasyonu',
    lessons: [{
      id: '9-1',
      title: '9.1_useMemo, useCallback ve React.memo',
      content: p('React\'te her re-render tüm bileşen fonksiyonunu yeniden çalıştırır. Büyük uygulamalarda bu gereksiz hesaplamalara ve render\'lara yol açabilir.') +
        section('useMemo — Değer Önbellekleme', p('Maliyetli hesaplama sonucunu bağımlılıklar değişene kadar önbelleğe alır. <br/><code>const sonuc = useMemo(() => agirHesaplama(veri), [veri]);</code>')) +
        section('useCallback — Fonksiyon Önbellekleme', p('Fonksiyon referansını sabit tutar. Child bileşenlere prop olarak fonksiyon geçerken gereksiz re-render\'ı önler.<br/><code>const handle = useCallback(() => islemYap(id), [id]);</code>')) +
        section('React.memo — Bileşen Önbellekleme', p('Props değişmemişse bileşenin yeniden render edilmesini engeller.<br/><code>export default React.memo(BenimBilesen);</code>')) +
        warn('Erken optimizasyon yapmayın! Önce profil çıkarın (React DevTools Profiler), sonra optimize edin. Gereksiz useMemo kodu karmaşıklaştırır.'),
      playgroundType: 'static'
    }]
  },
  {
    id: 10,
    title: '10. Context API',
    lessons: [{
      id: '10-1',
      title: '10.1_Global State ve Context',
      content: p('Context API, bileşen ağacının herhangi bir noktasındaki bileşenin, aradaki tüm bileşenler üzerinden prop geçirmeksizin veriye erişmesini sağlar.') +
        section('3 Adımda Context', ul([
          '<strong>1. Oluştur:</strong> <code>const TemaCtx = createContext(varsayilan);</code>',
          '<strong>2. Sağla:</strong> <code>&lt;TemaCtx.Provider value={tema}&gt;...&lt;/Provider&gt;</code>',
          '<strong>3. Tüket:</strong> <code>const tema = useContext(TemaCtx);</code>',
        ])) +
        section('Context Ne Zaman Kullanılmalı?', ul([
          'Tema (koyu/açık mod)',
          'Kullanıcı kimlik doğrulama bilgileri',
          'Dil/lokalizasyon ayarları',
          'Birden fazla bileşen tarafından paylaşılan global veri',
        ])) +
        tip('Performans', 'Context değeri değiştiğinde tüm consumer\'lar re-render olur. Farklı veriler için ayrı context\'ler oluşturun.'),
      playgroundType: 'react-state'
    }]
  },
  {
    id: 11,
    title: '11. useReducer',
    lessons: [{
      id: '11-1',
      title: '11.1_Karmaşık State Yönetimi',
      content: p('<code>useReducer</code>, karmaşık state mantığı için useState\'in güçlü alternatifidir. Redux\'un temel prensiplerine dayanır.') +
        section('Reducer Anatomisi', ul([
          '<strong>State:</strong> Uygulamanın mevcut durumu.',
          '<strong>Action:</strong> Ne yapmak istediğimizi tanımlayan obje: <code>{ type: "ARTIR", payload: 5 }</code>',
          '<strong>Reducer:</strong> (state, action) => newState — saf fonksiyon.',
          '<strong>Dispatch:</strong> Action göndererek state güncellemesini tetikler.',
        ])) +
        section('useState vs useReducer', ul([
          '✅ useState: Basit, bağımsız state değerleri için.',
          '✅ useReducer: Birbiriyle ilişkili state alanları, karmaşık güncelleme mantığı için.',
          '✅ useReducer: Test etmesi kolaydır — reducer pure function\'dır.',
        ])) +
        tip('Context + useReducer', 'Bu iki hook\'u birleştirerek basit bir global state yönetim sistemi (mini Redux) oluşturabilirsiniz.'),
      playgroundType: 'static'
    }]
  },
  {
    id: 12,
    title: '12. React Router',
    lessons: [{
      id: '12-1',
      title: '12.1_SPA Yönlendirme',
      content: p('React Router DOM, React uygulamalarında sayfa yenilemesi olmadan URL tabanlı gezinti sağlayan standart yönlendirme kütüphanesidir.') +
        section('Temel Router Bileşenleri', ul([
          '<code>BrowserRouter</code>: Tüm uygulamayı sarmalar, History API kullanır.',
          '<code>Routes</code>: Route\'ların kapsayıcısı.',
          '<code>Route path="/yol" element={&lt;Sayfa /&gt;}</code>: URL eşleşince bileşeni render eder.',
          '<code>Link to="/yol"</code>: Sayfa yenilemesiz geçiş.',
          '<code>Navigate to="/yol"</code>: Programatik yönlendirme.',
        ])) +
        section('Önemli Hooklar', ul([
          '<code>useParams()</code>: URL parametresini okur — <code>/urun/:id</code>',
          '<code>useNavigate()</code>: Programatik yönlendirme fonksiyonu.',
          '<code>useLocation()</code>: Mevcut URL bilgisine erişir.',
          '<code>useSearchParams()</code>: Sorgu parametrelerini okur/günceller.',
        ])) +
        tip('Nested Routes', 'İç içe route yapısı ile layout bileşenleri (navbar, sidebar) kalıcı tutulurken içerik değişebilir. <Outlet /> bileşeni ile alt route\'lar render edilir.'),
      playgroundType: 'static'
    }]
  }
];
