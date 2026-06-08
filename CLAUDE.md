# PROJECT.md — Restoran Demo (UI-Only)

> **Repo:** `berkant37/restorant-demo`
> **Amaç:** Erfurt (Thüringen) bölgesindeki — öncelikle lüks/fine-dining — restoranların eskimiş web sitelerinin modern, güncel bir versiyonunu **habersiz** hazırlayıp, "sizin için yeni bir konsept hazırladık, ister misiniz inceleyin?" yaklaşımıyla soğuk teklif olarak sunmak.
> **Bu faz:** Sadece **UI / frontend**. Hiçbir backend/sunucu fonksiyonu çalışmayacak (rezervasyon kaydı yok, mail gönderimi yok, ödeme yok). Tüm formlar görsel olarak tam ama submit'te "Demo modu" davranışı gösterir.

---

## 1. Strateji Özeti

| Konu | Karar |
|------|-------|
| Hedef pazar | Erfurt + çevresi, öncelik lüks/üst segment restoranlar |
| Yaklaşım | Demo-first cold outreach (önce hazırla, sonra göster) |
| Çıktı | Restoran başına private/unlisted demo linki (Vercel) |
| Ölçeklenme | Tek codebase + restoran başına config + görsel |
| Bu fazın kapsamı | UI tamamlanır, backend YOK |
| Satış kozu | "Before/After" karşılaştırması + yasal eksik (Impressum/DSGVO) vurgusu |

**Önemli not (pazar gerçeği):** Erfurt ~215k nüfuslu, "lüks" segment sınırlı. Hedef listeyi gerçekçi tut: fine-dining + butik otel restoranları + üst-orta segment şık mekanlar şeklinde genişletmeye hazır ol.

---

## 2. Kapsam — Yapılacaklar / Yapılmayacaklar

### ✅ Bu fazda yapılacak (UI)
- Tam responsive, mobile-first frontend
- Tüm sayfa ve bölümlerin tasarımı + statik içerik
- Restoran başına yeniden temalanabilir config sistemi
- Formların görsel tasarımı (rezervasyon, iletişim, newsletter)
- Çok dilli arayüz (DE / EN) — statik çeviri
- Demo bandı / "Vorschau" göstergesi
- Impressum & Datenschutzerklärung sayfaları (placeholder içerik)
- Before/After karşılaştırma sayfası (satış için)

### ❌ Bu fazda YAPILMAYACAK (backend)
- Rezervasyon kaydı / takvim entegrasyonu (UI var, submit mock)
- İletişim formu mail gönderimi (UI var, submit mock)
- Veritabanı (Supabase vb.)
- Ödeme / online sipariş
- Gerçek CMS / admin paneli
- Auth / kullanıcı yönetimi

> **Form davranışı:** Submit'te gerçek istek atılmaz. Bunun yerine başarı state'i + küçük bir "Bu bir demodur, form henüz aktif değil" bildirimi gösterilir. İçerik mock JSON'dan beslenir.

---

## 3. Teknik Mimari

| Katman | Seçim | Gerekçe |
|--------|-------|---------|
| Framework | Next.js (App Router) | SSG/statik export, hızlı, SEO uyumlu |
| Stil | Tailwind CSS + CSS değişkenleri (tema token) | Restoran başına hızlı re-skin |
| Animasyon | Framer Motion (ölçülü kullan) | Lüks his |
| İkon | lucide-react | Hafif, tutarlı |
| Dil | next-intl veya basit i18n sözlüğü | DE/EN |
| Deploy | Vercel | Mevcut stack'inle uyumlu, preview link kolay |
| İçerik | `/content/<restoran-slug>/config.ts` + JSON | Config-driven |

### Config-driven yapı (ölçeklenmenin kalbi)
Yeni restoran = yeni config + görsel klasörü. Kod değişmez.

```
content/
  golden-fork/          # restoran slug
    config.ts           # marka: isim, renk, font, iletişim, sosyal
    menu.json           # menü kategorileri + ürünler
    gallery/            # görseller
    texts.de.json       # Almanca metinler
    texts.en.json       # İngilizce metinler
```

`config.ts` örnek alanlar:
- `brand`: ad, slogan, logo, primaryColor, accentColor, fontHeading, fontBody
- `contact`: adres, telefon, email, harita koordinatı, açılış saatleri
- `social`: instagram, facebook, google maps linki
- `features`: { reservation: true, gallery: true, menuPdf: false }

---

## 4. Tasarım Sistemi (Design Tokens)

Lüks segment için **koyu, zarif, bol boşluklu (whitespace)** bir temel. Restoran rengine göre accent değişir.

| Token | Açıklama |
|-------|----------|
| `--color-bg` / `--color-surface` | Genelde koyu (charcoal/anthracite) veya kremsi |
| `--color-accent` | Restoranın marka rengi (altın, bordo, yeşil vb.) |
| `--font-heading` | Serif veya zarif display font (ör. Playfair, Cormorant) |
| `--font-body` | Okunaklı sans (ör. Inter, Manrope) |
| Spacing scale | Geniş, premium his için |
| Animasyon | `prefers-reduced-motion` desteği zorunlu |

Erişilebilirlik: kontrast WCAG AA, klavye navigasyonu, alt text.

---

## 5. Sayfa ve Bölüm Yapısı

### Sitemap
- `/` — Anasayfa (tek sayfa scroll veya çok sayfa, restorana göre)
- `/menu` — Menü
- `/gallery` — Galeri
- `/about` — Hakkımızda / hikaye
- `/reservation` — Rezervasyon (UI mock)
- `/contact` — İletişim + harita
- `/impressum` — Yasal (placeholder)
- `/datenschutz` — Gizlilik (placeholder)
- `/preview` — **Before/After** (yalnızca satış için, müşteriye özel)

### Yeniden kullanılabilir bölüm (section) kütüphanesi
1. **Header / Nav** — sticky, dil seçici (DE/EN), tıkla-ara, "Reservieren" CTA
2. **Hero** — tam ekran görsel/video, başlık, alt başlık, çift CTA (Menü + Rezervasyon)
3. **Menu** — kategori sekmeli, responsive (PDF değil, gerçek tasarım)
4. **Gallery** — grid + lightbox
5. **About / Story** — şefin/mekanın hikayesi
6. **Reservation** — tarih/saat/kişi formu (mock submit)
7. **Opening Hours** — net, gün gün
8. **Location / Map** — gömülü harita + adres + yol tarifi linki
9. **Reviews** — Google yorumları stilinde (statik)
10. **Contact** — form (mock) + telefon + email
11. **Footer** — Impressum/Datenschutz linkleri, sosyal, dil

---

## 6. Demo / Cold Outreach Davranışı

- Her demo herkese açık **indexlenmemeli** (`robots: noindex`).
- Üstte ince bir bant: "Vorschau-Konzept für [Restoran] — unverbindlich".
- Formlar submit'te: success state + "Demo: bu form henüz canlı değil" notu.
- Marka varlıkları (logo, foto) yalnızca özel demo linkinde; halka açık değil.

---

## 7. Almanya Yasal Gereksinimleri (demo'da placeholder, canlıda zorunlu)

| Öğe | Zorunluluk | Demo'da |
|-----|-----------|---------|
| Impressum (§5 DDG) | Yasal zorunlu | Placeholder sayfa hazır |
| Datenschutzerklärung (DSGVO) | Yasal zorunlu | Placeholder sayfa hazır |
| Cookie banner | Tracking varsa | UI hazır, pasif |

> Bu sayfaların **var olması** başlı başına bir satış argümanı: çoğu eski sitede ya yok ya eksik.

---

## 8. İçerik ve Görsel Stratejisi

- Görseller: restoranın mevcut sitesi/Google profilinden seçilir, kalite düşükse dikkatli kullan (lüks segmentte görsel kalitesi belirleyici).
- Menü: mevcut menüden derlenir, gerçek fiyatlarla doldurulur (güven verir).
- Metinler: DE asıl, EN çeviri. Ton: zarif, kısa, davetkar.

---

## 9. Klasör Yapısı (öneri)

```
restorant-demo/
  app/                  # Next.js App Router sayfaları
  components/
    sections/           # Hero, Menu, Gallery, Reservation...
    ui/                 # Button, Card, Nav, DemoBanner...
  content/
    <restoran-slug>/    # config + menu + texts + gallery
  lib/                  # i18n, config loader, helpers
  public/
  PROJECT.md
  CLAUDE.md             # (ayrıca oluşturulacak — agent talimatları)
```

---

## 10. Yol Haritası (Fazlar)

**Faz 0 — Kurulum**
- Next.js + Tailwind + Vercel deploy iskeleti
- Config sistemi + i18n altyapısı + tema token'ları

**Faz 1 — Section kütüphanesi (tek örnek restoran)**
- 11 bölümün hepsini bir "demo restoran" verisiyle tamamla
- Mobile-first, animasyon, erişilebilirlik

**Faz 2 — Çoklu restoran / re-skin testi**
- İkinci restoranı sadece config + görselle çıkar
- Re-skin süresini ölç (hedef: < 1 saat)

**Faz 3 — Satış varlıkları**
- Before/After sayfası
- Impressum/Datenschutz template
- Teklif akışı (Teklifo ile entegre denemesi)

---

## 11. Satış Akışı (referans)

1. Hedef restoran tespit → eski sitenin ekran görüntüsü al
2. Config + içerik doldur → demo deploy
3. Before/After hazırla
4. Soğuk mesaj: "Sizin için ücretsiz bir konsept hazırladık, link ekte"
5. İlgi → Teklifo üzerinden teklif (kurulum + aylık hosting/bakım)

---

## 12. Açık Kararlar / Sana Sorular

- Anasayfa: tek-sayfa scroll mı, çok-sayfa mı? (Lüks için tek-sayfa cazip)
- Font/renk: her restorana özel mi, yoksa 2-3 hazır "preset" tema mı?
- Demo restoran adı/teması: gerçek bir hedefle mi başlayalım, kurgusal "showcase" ile mi?
- Rezervasyon ileride: kendi mock UI mı kalsın, yoksa OpenTable/Quandoo entegrasyonuna mı hazırlayalım?

---

## 13. Ekstra Geliştirme Önerileri (nice-to-have)

- **Hız/Lighthouse skoru**: lüks his + 90+ performans satışta etkili.
- **Local SEO bloğu**: Google Business Profile uyumlu schema.org (Restaurant) markup — UI'da görünmez ama değer katar.
- **"Hızlı menü" QR**: masada QR ile açılan mobil menü görünümü (ekstra satış kalemi).
- **Tema preset galerisi**: müşteriye "3 farklı stil hazırladık" demek dönüşümü artırır.
- **Sosyal medya / Instagram feed bloğu** (statik mock) — restoranlar bunu sever.
