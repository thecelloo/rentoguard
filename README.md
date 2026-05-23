# RentoGuard Mobile

RentoGuard araç kiralama CRM platformunun React Native (Expo) mobil uygulaması.

## Özellikler

- 📊 **Dashboard** — Aktif kiralamalar, araç doluluk, gelir özeti
- 👥 **Müşteri Yönetimi** — Listeleme, arama, risk filtresi
- 🔒 **Risk Sorgulama** — SHA-256 hashing ile KVKK uyumlu kimlik sorgulama
- 🚗 **Araç Yönetimi** — Filo takibi, durum yönetimi
- 📋 **Kiralama Takibi** — Aktif, tamamlanan, gecikmiş kiralamalar
- 📄 **Sözleşmeler** — Kiralama sözleşmeleri
- 💳 **Ödemeler** — Ödeme takibi ve faturalar
- 📈 **Raporlar** — Gelir ve kiralama analizleri

## Kurulum

### Gereksinimler

- Node.js 18+
- Expo CLI
- iOS: Xcode (Mac gerekli)
- Android: Android Studio veya fiziksel cihaz

### Adımlar

```bash
# Bağımlılıkları yükle
npm install

# .env dosyasını oluştur
cp .env.example .env
# EXPO_PUBLIC_SUPABASE_URL ve EXPO_PUBLIC_SUPABASE_ANON_KEY değerlerini doldur

# Uygulamayı başlat
npx expo start

# iOS simulator
npx expo start --ios

# Android emulator
npx expo start --android
```

### Environment Variables

`.env` dosyası oluşturun:

```
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Proje Yapısı

```
src/
├── screens/
│   ├── auth/           # Login ekranı
│   ├── dashboard/      # Ana sayfa
│   ├── customers/      # Müşteri listesi, detay, form, risk sorgu
│   ├── vehicles/       # Araç listesi, detay, form
│   ├── rentals/        # Kiralama listesi, detay, form
│   ├── contracts/      # Sözleşmeler
│   ├── payments/       # Ödemeler
│   └── reports/        # Raporlar
├── navigation/         # React Navigation yapısı
├── components/
│   └── common/         # Button, Card, Badge, StatCard vb.
├── hooks/
│   └── useAuth.tsx     # Supabase auth context
├── services/
│   └── supabase.ts     # Supabase client
├── types/              # TypeScript tipleri
└── constants/
    └── theme.ts        # Renkler, tipografi, spacing
```

## KVKK Uyumu

Risk sorgulama özelliği, kimlik numaralarını asla düz metin olarak göndermez:

1. Kullanıcı TC/Pasaport numarası girer
2. `expo-crypto` ile SHA-256 hash oluşturulur (cihazda, offline)
3. Yalnızca hash Supabase'e gönderilir
4. Geri dönen yanıt: `clean | caution | high_risk` + kategori etiketleri

Kimlik numarası hiçbir şekilde sunucuya ulaşmaz.

## Supabase Tablolar

Mevcut RentoGuard web projenizin Supabase şemasıyla uyumludur:

- `firm_users` — Firma-kullanıcı ilişkisi
- `customers` — Müşteri kayıtları (tc_hash, passport_hash alanları)
- `vehicles` — Araç filo
- `rentals` — Kiralama işlemleri
- `contracts` — Sözleşmeler
- `payments` — Ödemeler
- `customer_risk_reports` — Risk raporları (sadece hash + seviye)

## Yayına Alma

```bash
# EAS Build kurulumu
npm install -g eas-cli
eas login
eas build:configure

# iOS build
eas build --platform ios

# Android build
eas build --platform android

# Her iki platform
eas build --platform all
```
