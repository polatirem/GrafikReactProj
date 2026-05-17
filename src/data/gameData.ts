export type QuestionType = 'multiple-choice' | 'fill-blank' | 'type-answer' | 'code-complete' | 'true-false';

export interface Question {
  id: string;
  type: QuestionType;
  question: string;
  code?: string;
  options?: string[];
  correctIndex?: number;
  correctAnswer?: string;
  blanks?: { text: string; answer: string }[];
  explanation: string;
  xp: number;
}

export interface GameLevel {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  position: 'left' | 'center' | 'right';
  questions: Question[];
}

export const GAME_LEVELS: GameLevel[] = [
  {
    id: 1,
    title: 'React Temelleri',
    subtitle: 'Giriş Soruları',
    icon: '⚛️',
    color: 'pink',
    position: 'center',
    questions: [
      {
        id: '1-1',
        type: 'multiple-choice',
        question: 'React hangi şirket tarafından geliştirilmiştir?',
        options: ['Google', 'Meta (Facebook)', 'Microsoft', 'Amazon'],
        correctIndex: 1,
        explanation: 'React, 2013 yılında Meta (eski adıyla Facebook) tarafından açık kaynak olarak yayımlandı.',
        xp: 10
      },
      {
        id: '1-2',
        type: 'true-false',
        question: 'React bir JavaScript frameworküdür (çerçevesidir).',
        options: ['Doğru', 'Yanlış'],
        correctIndex: 1,
        explanation: 'React bir framework değil, UI kütüphanesidir. Angular bir framework\'tür.',
        xp: 10
      },
      {
        id: '1-3',
        type: 'type-answer',
        question: 'React\'te kullanıcı arayüzlerini oluşturan bağımsız parçalara ne ad verilir? (Türkçe değil, İngilizce teknik terimini yazın)',
        correctAnswer: 'component',
        explanation: 'React\'in temel yapı taşları Component (Bileşen) olarak adlandırılır.',
        xp: 15
      },
      {
        id: '1-4',
        type: 'multiple-choice',
        question: 'JSX hangi araca çevrilir (transpile edilir)?',
        options: ['TypeScript', 'Babel', 'Webpack', 'Vite'],
        correctIndex: 1,
        explanation: 'Babel, JSX kodunu tarayıcının anlayabileceği React.createElement() çağrılarına dönüştürür.',
        xp: 10
      },
      {
        id: '1-5',
        type: 'fill-blank',
        question: 'Aşağıdaki boşlukları doldurun:',
        blanks: [
          { text: 'React\'te HTML benzeri sözdizimi _____ olarak adlandırılır.', answer: 'JSX' },
          { text: 'React uygulamaları _____ (SPA) mimarisini kullanır.', answer: 'Single Page Application' }
        ],
        explanation: 'JSX (JavaScript XML) React\'in temel sözdizimidir. SPA ise sayfa yenilemesi olmadan çalışan uygulamalardır.',
        xp: 20
      },
      {
        id: '1-6',
        type: 'code-complete',
        question: 'Aşağıdaki React bileşenini tamamlayın - fonksiyon adını yazın:',
        code: `_____ MyComponent() {\n  return <h1>Merhaba React!</h1>;\n}`,
        correctAnswer: 'function',
        explanation: 'Fonksiyonel bileşenler "function" anahtar kelimesiyle tanımlanır.',
        xp: 15
      },
      {
        id: '1-7',
        type: 'multiple-choice',
        question: 'React\'te sayfalar arası geçiş için hangi kütüphane kullanılır?',
        options: ['React Router', 'React Navigate', 'React Switch', 'React Link'],
        correctIndex: 0,
        explanation: 'React Router DOM, SPA\'larda URL yönlendirmesi için standart kütüphanedir.',
        xp: 10
      },
      {
        id: '1-8',
        type: 'type-answer',
        question: 'React\'te state yönetimi için kullanılan temel hook\'un adını yazın (örn: useXxx formatında)',
        correctAnswer: 'useState',
        explanation: 'useState, fonksiyonel bileşenlerde yerel state tanımlamak için kullanılan temel React hook\'udur.',
        xp: 15
      }
    ]
  },
  {
    id: 2,
    title: 'Virtual DOM',
    subtitle: 'Diffing & Reconciliation',
    icon: '🌐',
    color: 'fuchsia',
    position: 'left',
    questions: [
      {
        id: '2-1',
        type: 'multiple-choice',
        question: 'Virtual DOM\'un temel amacı nedir?',
        options: [
          'CSS stillerini yönetmek',
          'Gerçek DOM güncellemelerini minimize ederek performansı artırmak',
          'API istekleri göndermek',
          'Bileşenler arası iletişimi sağlamak'
        ],
        correctIndex: 1,
        explanation: 'Virtual DOM, yalnızca değişen kısımları gerçek DOM\'a yansıtarak pahalı DOM operasyonlarını azaltır.',
        xp: 10
      },
      {
        id: '2-2',
        type: 'type-answer',
        question: 'Virtual DOM\'un eski ve yeni versiyonunu karşılaştırma sürecine ne denir? (İngilizce)',
        correctAnswer: 'diffing',
        explanation: 'Diffing Algoritması, iki Virtual DOM ağacı arasındaki farkları tespit eden süreçtir.',
        xp: 15
      },
      {
        id: '2-3',
        type: 'true-false',
        question: 'React her state değişiminde tüm gerçek DOM\'u yeniden render eder.',
        options: ['Doğru', 'Yanlış'],
        correctIndex: 1,
        explanation: 'Yanlış! React yalnızca değişen düğümleri günceller. Bu "Reconciliation" olarak adlandırılır.',
        xp: 10
      },
      {
        id: '2-4',
        type: 'multiple-choice',
        question: 'React\'te Reconciliation süreci hangi sırayla gerçekleşir?',
        options: [
          'Render → Patch → Diffing',
          'State Değişimi → Yeni VDOM → Diffing → Gerçek DOM Güncelleme',
          'Diffing → State → Render',
          'Gerçek DOM → Virtual DOM → Render'
        ],
        correctIndex: 1,
        explanation: 'Doğru sıra: State değişir → React yeni Virtual DOM oluşturur → Eski ile karşılaştırır (Diff) → Sadece farkları gerçek DOM\'a yazar.',
        xp: 15
      },
      {
        id: '2-5',
        type: 'fill-blank',
        question: 'Boşlukları doldurun:',
        blanks: [
          { text: 'React, bellekte gerçek DOM\'un hafif bir kopyasını _____ olarak tutar.', answer: 'Virtual DOM' },
          { text: 'Değişen minimal DOM güncellemesine _____ denir.', answer: 'patch' }
        ],
        explanation: 'Virtual DOM hafızada tutulur ve Diffing sonrası minimum patch gerçek DOM\'a uygulanır.',
        xp: 20
      },
      {
        id: '2-6',
        type: 'code-complete',
        question: 'Liste render ederken performans için her elemana verilmesi gereken prop:',
        code: `{items.map(item => (\n  <li _____={item.id}>{item.name}</li>\n))}`,
        correctAnswer: 'key',
        explanation: '"key" prop\'u React\'in Diffing algoritmasının liste elemanlarını doğru eşleştirmesini sağlar.',
        xp: 15
      },
      {
        id: '2-7',
        type: 'multiple-choice',
        question: '"key" prop\'u olmadan liste render edildiğinde ne olur?',
        options: [
          'Hata verir ve uygulama çöker',
          'React listenin tamamını her güncellemede yeniden render edebilir',
          'Hiçbir şey olmaz, key opsiyoneldir',
          'TypeScript uyarı verir'
        ],
        correctIndex: 1,
        explanation: 'Key olmadan React hangi elemanın değiştiğini bilemez ve gereksiz re-render\'a yol açar.',
        xp: 10
      },
      {
        id: '2-8',
        type: 'type-answer',
        question: 'React\'in Virtual DOM karşılaştırma ve güncelleme sürecinin genel adı nedir? (İngilizce, 1 kelime)',
        correctAnswer: 'reconciliation',
        explanation: 'Reconciliation, React\'in Virtual DOM farkını tespit edip gerçek DOM\'u minimum değişiklikle güncellemesi sürecidir.',
        xp: 15
      }
    ]
  },
  {
    id: 3,
    title: 'JSX Ustası',
    subtitle: 'JSX Kuralları ve Sözdizimi',
    icon: '📝',
    color: 'rose',
    position: 'right',
    questions: [
      {
        id: '3-1',
        type: 'multiple-choice',
        question: 'JSX\'te HTML\'deki "class" özelliği nasıl yazılır?',
        options: ['class', 'className', 'htmlClass', 'cssClass'],
        correctIndex: 1,
        explanation: '"class" JavaScript\'te rezerve kelimedir. JSX\'te "className" kullanılır.',
        xp: 10
      },
      {
        id: '3-2',
        type: 'fill-blank',
        question: 'JSX kurallarını tamamlayın:',
        blanks: [
          { text: 'JSX\'te "<img>" etiketi _____ şeklinde kapatılmalıdır.', answer: '<img />' },
          { text: 'JSX\'te HTML "onclick" olayı _____ şeklinde yazılır.', answer: 'onClick' }
        ],
        explanation: 'JSX camelCase kullanır ve tüm etiketler kapatılmalıdır.',
        xp: 20
      },
      {
        id: '3-3',
        type: 'true-false',
        question: 'JSX\'te bir bileşen birden fazla kök eleman döndürebilir.',
        options: ['Doğru', 'Yanlış'],
        correctIndex: 1,
        explanation: 'Yanlış! JSX tek kök eleman döndürmelidir. Birden fazla eleman için <> Fragment </> kullanılır.',
        xp: 10
      },
      {
        id: '3-4',
        type: 'code-complete',
        question: 'JSX\'te değişken değeri göstermek için doğru sözdizimi:',
        code: `const isim = "React";\nreturn <h1>Merhaba _{isim}_</h1>;`,
        correctAnswer: '{isim}',
        explanation: 'JSX içinde JavaScript ifadeleri {} süslü parantezler içinde yazılır.',
        xp: 15
      },
      {
        id: '3-5',
        type: 'multiple-choice',
        question: 'Aşağıdakilerden hangisi geçerli bir JSX ifadesidir?',
        options: [
          '<div class="box">İçerik</div>',
          '<div className="box">İçerik</div>',
          '<div className=box>İçerik</div>',
          '<DIV className="box">İçerik</DIV>'
        ],
        correctIndex: 1,
        explanation: 'JSX\'te className kullanılmalı ve değerler çift tırnak içinde olmalıdır. Etiketler küçük harf.',
        xp: 10
      },
      {
        id: '3-6',
        type: 'type-answer',
        question: 'JSX\'te birden fazla elementi sarmak için kullanılan React bileşeninin adı (İngilizce):',
        correctAnswer: 'Fragment',
        explanation: 'React.Fragment veya kısaca <> </> şeklinde kullanılır, gereksiz DOM elementi eklemez.',
        xp: 15
      },
      {
        id: '3-7',
        type: 'multiple-choice',
        question: 'JSX\'te inline stil nasıl uygulanır?',
        options: [
          'style="color: red"',
          'style={{color: "red"}}',
          'css={{color: "red"}}',
          'style={color: red}'
        ],
        correctIndex: 1,
        explanation: 'Inline stil için çift süslü parantez kullanılır. Dıştaki {} JSX ifadesi, içteki {} JavaScript objesidir.',
        xp: 10
      },
      {
        id: '3-8',
        type: 'fill-blank',
        question: 'Tamamlayın:',
        blanks: [
          { text: 'JSX kodu arka planda Babel tarafından _____ çağrısına dönüştürülür.', answer: 'React.createElement' },
          { text: 'JSX\'te yorum satırı _____ içinde yazılır.', answer: '{/* */}' }
        ],
        explanation: 'Babel, JSX\'i React.createElement() API çağrılarına çevirir.',
        xp: 20
      }
    ]
  },
  {
    id: 4,
    title: 'Props Ustası',
    subtitle: 'Bileşenler Arası Veri',
    icon: '🔗',
    color: 'pink',
    position: 'center',
    questions: [
      {
        id: '4-1',
        type: 'multiple-choice',
        question: 'Props\'lar hangi yönde akar?',
        options: ['Child\'dan Parent\'a', 'Parent\'tan Child\'a', 'Her iki yönde', 'Yatay olarak'],
        correctIndex: 1,
        explanation: 'React\'te veri akışı tek yönlüdür (unidirectional). Parent\'tan Child\'a akar.',
        xp: 10
      },
      {
        id: '4-2',
        type: 'true-false',
        question: 'Child bileşen, kendisine gelen props\'u doğrudan değiştirebilir.',
        options: ['Doğru', 'Yanlış'],
        correctIndex: 1,
        explanation: 'Props salt okunurdur (read-only). Child bileşen props\'u değiştiremez.',
        xp: 10
      },
      {
        id: '4-3',
        type: 'code-complete',
        question: 'Aşağıdaki bileşende props destructuring\'i tamamlayın:',
        code: `function Karsilama({ _____ }) {\n  return <h1>Merhaba {isim}!</h1>;\n}`,
        correctAnswer: 'isim',
        explanation: 'Props destructuring ile { isim } yazarak doğrudan değişkene erişiriz.',
        xp: 15
      },
      {
        id: '4-4',
        type: 'multiple-choice',
        question: '"Prop Drilling" problemi nedir?',
        options: [
          'Props\'un çok büyük veri içermesi',
          'Props\'un birçok ara bileşen üzerinden geçirilmesi',
          'Props\'un undefined olması',
          'Props tiplerinin hatalı olması'
        ],
        correctIndex: 1,
        explanation: 'Prop Drilling, veriyi gerçek ihtiyacı olmayan ara bileşenlerden geçirmek zorunda kalmaktır. Context API bu sorunu çözer.',
        xp: 10
      },
      {
        id: '4-5',
        type: 'type-answer',
        question: 'Props için varsayılan değer (default value) TypeScript\'te nasıl belirtilir? Sözdizimi: parametre = _____ (örnek ile)',
        correctAnswer: 'default',
        explanation: 'function Button({ renk = "pink" }) şeklinde default değer atanır.',
        xp: 15
      },
      {
        id: '4-6',
        type: 'fill-blank',
        question: 'Tamamlayın:',
        blanks: [
          { text: 'Tüm alt içeriklere erişmek için _____ prop\'u kullanılır.', answer: 'children' },
          { text: 'Props\'ların tipini TypeScript\'te _____ ile tanımlarız.', answer: 'interface' }
        ],
        explanation: 'children prop\'u bileşenin JSX içeriğine eriştirir. TypeScript\'te interface ile tip güvenliği sağlanır.',
        xp: 20
      },
      {
        id: '4-7',
        type: 'multiple-choice',
        question: 'Bir fonksiyonu prop olarak geçirmek için doğru sözdizimi:',
        options: [
          '<Button onClick="handleClick" />',
          '<Button onClick={handleClick} />',
          '<Button onClick={handleClick()} />',
          '<Button onClick=handleClick />'
        ],
        correctIndex: 1,
        explanation: 'Fonksiyon referansı {} içinde geçirilir. handleClick() yazılırsa render anında çalışır!',
        xp: 10
      },
      {
        id: '4-8',
        type: 'true-false',
        question: 'Prop Drilling problemini çözmek için React Context API kullanılabilir.',
        options: ['Doğru', 'Yanlış'],
        correctIndex: 0,
        explanation: 'Doğru! Context API, global state oluşturarak ara bileşenlerden prop geçirme ihtiyacını ortadan kaldırır.',
        xp: 10
      }
    ]
  },
  {
    id: 5,
    title: 'State Savaşçısı',
    subtitle: 'useState & Re-render',
    icon: '⚡',
    color: 'fuchsia',
    position: 'left',
    questions: [
      {
        id: '5-1',
        type: 'multiple-choice',
        question: 'useState hook\'u ne döndürür?',
        options: [
          'Sadece state değeri',
          'State değeri ve setter fonksiyonu içeren bir dizi',
          'Bir obje',
          'State değeri ve bir boolean'
        ],
        correctIndex: 1,
        explanation: 'useState bir dizi döner: [stateDeğeri, setterFonksiyonu]',
        xp: 10
      },
      {
        id: '5-2',
        type: 'code-complete',
        question: 'useState kullanımını tamamlayın:',
        code: `const [sayac, _____] = useState(0);`,
        correctAnswer: 'setSayac',
        explanation: 'Convention olarak setter fonksiyonu "set" + state ismi şeklinde adlandırılır.',
        xp: 15
      },
      {
        id: '5-3',
        type: 'true-false',
        question: 'State direkt olarak değiştirilebilir: sayac = sayac + 1',
        options: ['Doğru', 'Yanlış'],
        correctIndex: 1,
        explanation: 'Yanlış! State\'i doğrudan değiştirmek React\'i re-render tetiklemiyor. setSayac(sayac + 1) kullanılmalı.',
        xp: 10
      },
      {
        id: '5-4',
        type: 'multiple-choice',
        question: 'State güncellemesi hakkında hangisi doğrudur?',
        options: [
          'setState senkron çalışır ve anında günceller',
          'setState asenkron çalışır, React güncellemeleri toplar',
          'setState her zaman bileşeni 2 kez render eder',
          'setState sadece class bileşenlerde çalışır'
        ],
        correctIndex: 1,
        explanation: 'React, performans için birden fazla setState çağrısını toplu işler (batching). Güncelleme asenkrondur.',
        xp: 15
      },
      {
        id: '5-5',
        type: 'fill-blank',
        question: 'Tamamlayın:',
        blanks: [
          { text: 'Önceki state\'e dayalı güncelleme için _____ kullanılır.', answer: 'functional update' },
          { text: 'State değişince bileşen _____ olur.', answer: 're-render' }
        ],
        explanation: 'setSayac(prev => prev + 1) şeklinde functional update ile yarış durumu (race condition) önlenir.',
        xp: 20
      },
      {
        id: '5-6',
        type: 'type-answer',
        question: 'Karmaşık state mantığı için useState yerine kullanılan hook\'un adı:',
        correctAnswer: 'useReducer',
        explanation: 'useReducer, Redux benzeri reducer pattern ile karmaşık state yönetimi için kullanılır.',
        xp: 15
      },
      {
        id: '5-7',
        type: 'multiple-choice',
        question: 'Hangi durum re-render tetikler?',
        options: [
          'Yerel değişkenin değişmesi',
          'useState setter\'ının çağrılması',
          'window.title değişmesi',
          'console.log çalışması'
        ],
        correctIndex: 1,
        explanation: 'Sadece useState setter\'ı (setState), useReducer dispatch ve parent re-render bileşeni yeniden render eder.',
        xp: 10
      },
      {
        id: '5-8',
        type: 'code-complete',
        question: 'Obje state güncellemesini tamamlayın (spread kullanın):',
        code: `setUser(prev => ({ _____, isim: "Yeni İsim" }));`,
        correctAnswer: '...prev',
        explanation: 'Obje state\'ini güncellerken spread operatörü ile önceki değerleri koruyup sadece değişeni yazarız.',
        xp: 15
      }
    ]
  },
  {
    id: 6,
    title: 'Hooks Şampiyonu',
    subtitle: 'useEffect & İleri Hooks',
    icon: '🎣',
    color: 'rose',
    position: 'right',
    questions: [
      {
        id: '6-1',
        type: 'multiple-choice',
        question: 'useEffect ne zaman çalışır?',
        options: [
          'Sadece ilk render\'da',
          'Her render\'da veya bağımlılıklar değişince',
          'Sadece state değişince',
          'Manuel olarak çağrılınca'
        ],
        correctIndex: 1,
        explanation: 'Bağımlılık dizisine göre değişir: [] = sadece mount, [dep] = dep değişince, yok = her render.',
        xp: 10
      },
      {
        id: '6-2',
        type: 'fill-blank',
        question: 'useEffect bağımlılıklarını tamamlayın:',
        blanks: [
          { text: 'Sadece bir kez çalıştırmak için bağımlılık dizisi _____ olmalıdır.', answer: '[]' },
          { text: 'useEffect\'te cleanup (temizleme) için _____ döndürülür.', answer: 'return function' }
        ],
        explanation: 'Boş [] sadece mount\'ta çalıştırır. Cleanup fonksiyonu bellek sızıntılarını önler.',
        xp: 20
      },
      {
        id: '6-3',
        type: 'type-answer',
        question: 'Maliyetli hesaplamaları önbelleğe alan hook\'un adı:',
        correctAnswer: 'useMemo',
        explanation: 'useMemo, değeri; useCallback ise fonksiyonu memoize eder. Gereksiz yeniden hesaplamayı önler.',
        xp: 15
      },
      {
        id: '6-4',
        type: 'true-false',
        question: 'useEffect içinde async/await doğrudan kullanılabilir.',
        options: ['Doğru', 'Yanlış'],
        correctIndex: 1,
        explanation: 'Yanlış! useEffect callback\'i async olamaz. İçinde ayrı bir async fonksiyon tanımlanıp çağrılmalıdır.',
        xp: 10
      },
      {
        id: '6-5',
        type: 'multiple-choice',
        question: 'useMemo ile useCallback arasındaki fark nedir?',
        options: [
          'Fark yoktur, aynı şeydir',
          'useMemo değer, useCallback fonksiyon önbelleğe alır',
          'useMemo asenkron, useCallback senkrondur',
          'useMemo hook\'tur, useCallback değildir'
        ],
        correctIndex: 1,
        explanation: 'useMemo hesaplama sonucunu, useCallback fonksiyon referansını memoize eder.',
        xp: 15
      },
      {
        id: '6-6',
        type: 'code-complete',
        question: 'useEffect cleanup\'ını tamamlayın:',
        code: `useEffect(() => {\n  const timer = setInterval(tick, 1000);\n  return () => _____;\n}, []);`,
        correctAnswer: 'clearInterval(timer)',
        explanation: 'Cleanup fonksiyonu bileşen unmount olduğunda çalışır ve timer\'ı temizler.',
        xp: 15
      },
      {
        id: '6-7',
        type: 'multiple-choice',
        question: 'useRef hook\'u ne için kullanılır?',
        options: [
          'State tutmak için',
          'DOM elementlerine ve re-render tetiklemeden değer saklamak için',
          'API çağrısı yapmak için',
          'Route değiştirmek için'
        ],
        correctIndex: 1,
        explanation: 'useRef, DOM erişimi ve re-render tetiklemeden kalıcı değer saklama için kullanılır.',
        xp: 10
      },
      {
        id: '6-8',
        type: 'type-answer',
        question: 'Context değerini bir bileşende okumak için kullanılan hook:',
        correctAnswer: 'useContext',
        explanation: 'useContext(MyContext) ile context değerine doğrudan erişilir, prop drilling\'e gerek kalmaz.',
        xp: 15
      }
    ]
  }
];
