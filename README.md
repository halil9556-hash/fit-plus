# Fit-Plus (NutriLog) — Akıllı Beslenme, Derin Analiz ve Topluluk Uygulaması

Sadece kalori saymanın ötesine geçen; tüketilen besinlerin vücuttaki fizyolojik etkilerini, faydalarını ve ideal tüketim zamanlarını yapay zeka ile analiz eden, kişisel besin defteri ve sporcu topluluğu forumunu tek çatı altında toplayan karanlık temalı mobil uygulama.

## Öne Çıkan Özellikler

- **Derin Besin Analizi (AI):** Metin veya fotoğraf üzerinden yalnızca kalori/makro değil; besinin vücuttaki etkilerini, nelere iyi geldiğini, ideal tüketim zamanını ve dikkat edilmesi gereken noktaları listeler.
- **Kişisel Besin Defteri:** Günler arası geçiş yapabilme, öğün bazlı (Kahvaltı, Öğle, Akşam, Ara Öğün) kayıt tutma ve güne özel serbest notlar ekleme.
- **Canlı Günlük Özet:** Günlük kalori hedefi ilerleme çubuğu, anlık makro toplamları ve o gün tüketilen besinlerin vücut etkileri özeti.
- **Topluluk & Forum:** Beslenme, spor, tarif ve tavsiye kategorilerinde filtreleme, yeni konu açma, beğeni ve yorum sistemi.
- **Göz Yormayan Karanlık Arayüz:** Tam siyah yerine mat kömür (`#0D0F12`) ve koyu arduvaz (`#161A20`) tonlarıyla tasarlanmış minimalist kullanıcı deneyimi.
- **Otomatik Demo / Yerel Mod:** API anahtarları girilmeden de tüm ekranlar yerel depolama (`AsyncStorage`) ve örnek analiz verileriyle sorunsuz test edilebilir.

## Teknoloji Yığını

- **Framework:** React Native (Expo) + TypeScript
- **Navigasyon:** Expo Router (Dosya Tabanlı Yönlendirme)
- **Yapay Zeka:** Google Gemini API (`gemini-2.5-flash`)
- **Backend & Auth:** Supabase (PostgreSQL + Row Level Security)
- **Yerel Depolama:** `@react-native-async-storage/async-storage`
- **Medya:** `expo-image-picker`

## Klasör Mimarisi

```text
fit-plus/
├── src/
│   ├── app/
│   │   ├── _layout.tsx          # Ana Provider ve Stack sarmalayıcısı
│   │   └── (tabs)/              # Alt sekme ekranları (Özet, Tara, Defter, Forum)
│   ├── components/
│   │   ├── forum/               # PostCard, CreatePostModal
│   │   ├── nutrition/           # AnalysisResultCard
│   │   └── ui/                  # AuthModal
│   ├── constants/
│   │   └── theme.ts             # Karanlık tema renk ve boşluk sabitleri
│   ├── context/                 # AuthContext, JournalContext, ForumContext
│   ├── services/                # aiService.ts, supabase.ts
│   └── types/                   # TypeScript veri modelleri
├── supabase/
│   └── schema.sql               # Supabase veritabanı tablo ve RLS şeması
└── .env.example                 # Ortam değişkenleri şablonu
```
