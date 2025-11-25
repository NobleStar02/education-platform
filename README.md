# 🎯 Kodlama Eğitim Platformu

İnteraktif, eğlenceli ve oyunlaştırılmış bir JavaScript öğrenme platformu.

## ✨ Özellikler

### 🎮 Oyunlaştırılmış Öğrenme
- İnteraktif dersler ile sıkılmadan öğrenin
- Adım adım ilerleyen zorluk seviyeleri (Başlangıç, Orta, İleri)
- Her ders sonunda pekiştirici testler
- Başarı rozetleri ve streak sistemi

### 📚 Kapsamlı İçerik
- **6+ İnteraktif Ders**: JavaScript temellerinden ileri seviye konulara
- **30+ Test Sorusu**: Her ders için detaylı açıklamalı sorular
- **Canlı Kod Örnekleri**: Kopyala, yapıştır, dene!

### 🎨 Modern Tasarım
- Glassmorphism efektleri
- Smooth animasyonlar ve geçişler
- Dark mode (varsayılan)
- Tam responsive tasarım (mobil, tablet, desktop)

### 🔐 Güvenli Kimlik Doğrulama
- Google Sign-In
- Apple Sign-In
- Firebase Authentication

### 📊 İlerleme Takibi
- Tamamlanan dersler
- Test skorları
- Açılan dersler
- Günlük streak sayacı
- Local storage ile veri saklama

## 🚀 Kurulum

### Gereksinimler
- Node.js 18+ 
- npm veya yarn

### Adımlar

1. **Bağımlılıkları yükleyin:**
```bash
npm install
```

2. **Firebase Konfigürasyonu:**

`.env` dosyası oluşturun ve Firebase bilgilerinizi ekleyin:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**Firebase Console'dan nasıl alınır:**
1. [Firebase Console](https://console.firebase.google.com/) 'a gidin
2. Yeni proje oluşturun veya mevcut projeyi seçin
3. Project Settings > General > Your apps bölümünden web app ekleyin
4. Firebase SDK snippet'ten config bilgilerini kopyalayın
5. Authentication > Sign-in method'dan Google ve Apple'ı aktifleştirin

3. **Geliştirme sunucusunu başlatın:**
```bash
npm run dev
```

4. **Tarayıcıda açın:**
```
http://localhost:5173
```

## 📁 Proje Yapısı

```
src/
├── components/
│   ├── auth/              # Kimlik doğrulama bileşenleri
│   ├── common/            # Yeniden kullanılabilir bileşenler
│   ├── dashboard/         # Dashboard sayfası
│   ├── home/              # Landing page
│   ├── lessons/           # Ders bileşenleri
│   ├── profile/           # Profil sayfası
│   ├── quiz/              # Test bileşenleri
│   └── subscription/      # Abonelik sayfası
├── contexts/              # React Context'ler
│   ├── AuthContext.jsx    # Kimlik doğrulama
│   └── ProgressContext.jsx # İlerleme takibi
├── data/                  # Mock veriler
│   ├── mockLessons.js     # Ders verileri
│   └── mockQuizzes.js     # Test verileri
├── utils/                 # Yardımcı fonksiyonlar
│   ├── constants.js       # Sabitler
│   └── helpers.js         # Yardımcı fonksiyonlar
├── config/                # Konfigürasyon dosyaları
│   └── firebase.js        # Firebase config
├── App.jsx                # Ana uygulama
├── main.jsx               # Entry point
└── index.css              # Global stiller
```

## 🎓 Ders İçeriği

### Başlangıç Seviyesi
1. **JavaScript'e Giriş** - Değişkenler, veri tipleri, console.log
2. **Koşullu İfadeler** - if-else, switch-case, karşılaştırma operatörleri
3. **Döngüler** - for, while, forEach

### Orta Seviye
4. **Fonksiyonlar** - Function declaration, arrow functions, callback
5. **Diziler ve Array Metodları** - map, filter, reduce

### İleri Seviye
6. **Asenkron JavaScript** - Promises, async/await, fetch API

## 🛠️ Teknoloji Stack'i

- **Frontend Framework**: React 18+
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **Authentication**: Firebase Auth
- **Styling**: Vanilla CSS (Glassmorphism, Gradients)
- **Icons**: React Icons
- **State Management**: React Context API
- **Data Storage**: Local Storage (mock data)

## 🎨 Tasarım Sistemi

### Renkler
- Primary Purple: `#8b5cf6`
- Primary Blue: `#3b82f6`
- Primary Pink: `#ec4899`
- Gradients: Modern vibrant combinations

### Typography
- Headings: Outfit
- Body: Inter

### Efektler
- Glassmorphism cards
- Smooth animations
- Hover effects
- Gradient backgrounds

## 📱 Gelecek Özellikler

### Kısa Vadeli
- [ ] Tüm sayfa bileşenlerini tamamla
- [ ] Navbar ve Footer ekle
- [ ] Daha fazla ders içeriği
- [ ] Daha fazla test sorusu
- [ ] Achievement sistemi

### Orta Vadeli
- [ ] Backend entegrasyonu (Supabase/Firebase)
- [ ] Gerçek zamanlı ilerleme senkronizasyonu
- [ ] Sosyal özellikler (liderlik tablosu)
- [ ] Sertifika sistemi

### Uzun Vadeli
- [ ] **Mobil Uygulama** (React Native/Capacitor)
- [ ] **App Store** yayınlama
- [ ] **Google Play Store** yayınlama
- [ ] Abonelik sistemi (Stripe/RevenueCat)
- [ ] Reklam entegrasyonu (AdMob)
- [ ] Push notifications
- [ ] Offline mode

## 🤝 Katkıda Bulunma

Bu proje aktif geliştirme aşamasındadır. Katkılarınızı bekliyoruz!

## 📄 Lisans

Bu proje eğitim amaçlıdır.

## 📞 İletişim

Sorularınız için issue açabilirsiniz.

---

**Not**: Firebase konfigürasyonunu `.env` dosyasına eklemeyi unutmayın! Aksi takdirde authentication çalışmayacaktır.
