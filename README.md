# ReactMacerası - Eğitim Platformu 🚀

Bu proje, React ve TypeScript'in temellerini eğlenceli ve interaktif bir şekilde öğretmek için tasarlanmış modern bir web platformudur. Proje, "React tsx eğitim sayfası" gereksinimlerine tam uygun olarak geliştirilmiştir.

## 🌟 Özellikler

- **React + TSX**: Proje tamamen modern React (Fonksiyonel Bileşenler) ve TypeScript ile geliştirilmiştir.
- **Tip Güvenliği**: Tüm bileşenlerde `Props` ve gerekli arayüz (Interface) tanımlamaları yapılmıştır.
- **Bileşen Tabanlı Mimari**: Uygulama mantıklı ve yeniden kullanılabilir küçük parçalara (Hero, Header, LessonContent vb.) bölünmüştür.
- **Modern Tasarım**: Tailwind CSS kullanılarak renkli, göz alıcı ve eğlenceli bir tasarım elde edilmiştir.
- **Animasyonlar**: Framer Motion kütüphanesi ile kullanıcı deneyimini artıran akıcı animasyonlar (float, wiggle) eklenmiştir.
- **İnteraktif Bileşen**: "State ve Props Deneyimi" alanında, React'in reaktivite sistemi canlı olarak test edilebilir.
- **Tamamen Responsive**: Mobil cihazlardan geniş masaüstü ekranlara kadar her boyutta kusursuz görünür.
- **Sevimli Maskot**: Eğitimi daha neşeli hale getiren özel olarak üretilmiş bir React maskotu.

## ⚙️ Teknik Gereksinimler Karşılandı

- ✅ Fonksiyonel bileşenler kullanıldı
- ✅ Props ve Type/Interface tanımları yapıldı
- ✅ Bileşen tabanlı yapı oluşturuldu
- ✅ Tailwind CSS ile modern stil yaklaşımı uygulandı
- ✅ Mobil uyumlu (Responsive) tasarım yapıldı
- ✅ Figma kullanılmadan, tamamen kod ile harika bir UI/UX yaratıldı
- ✅ Çalışır durumda bir React projesi teslim ediliyor

## 🚀 Projeyi Çalıştırma

Projeyi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin:

### Ön Koşullar
- Bilgisayarınızda Node.js yüklü olmalıdır.

### Kurulum Adımları

1. Terminali açın ve proje dizinine gidin:
   ```bash
   cd grafikproje
   ```

2. Gerekli bağımlılıkları (paketleri) yükleyin:
   ```bash
   npm install
   ```

3. Geliştirici sunucusunu başlatın:
   ```bash
   npm run dev
   ```
   *Not: Gereksinimlerdeki `npm start` yerine Vite kullanıldığı için standart olan `npm run dev` komutu çalıştırılmalıdır.*

4. Tarayıcınızda açılan adrese gidin (Genellikle `http://localhost:5173/`).

## 📁 Proje Klasör Yapısı

```
grafikproje/
├── public/                 # Statik dosyalar (Mascot resmi vb.)
├── src/
│   ├── components/         # Yeniden kullanılabilir React bileşenleri
│   │   ├── CodeExample.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── InteractiveComponent.tsx
│   │   └── LessonContent.tsx
│   ├── lib/
│   │   └── utils.ts        # Yardımcı fonksiyonlar (clsx, tailwind-merge)
│   ├── App.tsx             # Ana uygulama bileşeni
│   ├── index.css           # Global Tailwind stilleri
│   └── main.tsx            # Uygulama giriş noktası
├── index.html
├── package.json
├── tailwind.config.js      # Tailwind CSS yapılandırması
├── postcss.config.js
└── tsconfig.json           # TypeScript yapılandırması
```

## 🎨 Tasarım Kararları

- **Renk Paleti**: Eğitim stresini azaltmak için eğlenceli ve canlı renkler (Fuchsia, Blue, Yellow) tercih edilmiştir.
- **Tipografi**: Tailwind'in modern sans-serif fontu kullanılarak okunabilirlik maksimize edilmiştir.
- **Erişilebilirlik**: Hover efektleri, tıklama hissiyatı ve odaklanma (focus) stilleri ile etkileşim artırılmıştır.
