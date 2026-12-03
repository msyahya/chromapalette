# Chroma Palette — Rencana SEO & AdSense

> Dokumen kerja. Perbarui status dengan mencentang `[x]` saat tiap item selesai.
> Tanggal: 2025 (perbarui sesuai progres).

---

## Ringkasan diagnosis

**Sudah bagus (fondasi teknis):**
- [x] Meta title + description unik per halaman
- [x] `canonical` di tiap halaman
- [x] OG + Twitter card
- [x] JSON-LD `Organization` + `WebSite`
- [x] `sitemap.xml` + `robots.txt` live
- [x] HTML semantik, HTTPS, mobile-responsive, security headers (vercel.json)
- [x] Brand konsisten "Chroma Palette"
- [x] `og:image` + `twitter:image` di semua 13 halaman (16 Okt 2026)
- [x] `apple-touch-icon.png` di semua 13 halaman (16 Okt 2026)

- [x] Konten teks tipis — tool page sudah diperkaya (16 Okt 2026)
- [x] Schema `FAQPage` di 6 tool page (16 Okt 2026)
- [x] Blog `/blog/` live dengan 8 artikel komprehensif long-tail (16 Okt 2026)
- [x] Konten substantif siap untuk review AdSense (16 Okt 2026)
- [ ] **Koreksi 3 Des 2026: situs DITOLAK AdSense 12 Nov 2026 — alasan "Konten tanpa manfaat" (Low value content).** Homepage saat itu cuma ~380 kata, kode AdSense tidak terpasang, Privacy Policy belum menyebut AdSense eksplisit. Perbaikan 3 Des 2026: homepage diperkaya jadi ~1.100 kata + FAQ (6 pertanyaan) + internal link, Privacy Policy diperbarui (AdSense + cookie DoubleClick + opt-out), kode AdSense dipasang di 28 halaman, schema WebApplication + FAQPage di homepage. **JANGAN ajukan ulang sebelum situs terindeks Google dan ada trafik organik (Fase 1 masih belum dikerjakan).**
- [ ] Belum terverifikasi di Search Console / Analytics (butuh akun Google pemilik situs)

---

## FASE 1 — Verifikasi & Indeksasi (minggu 1)

Tujuan: buat Google & Bing menemukan + mengindeks situs.

### 1.1 Google Search Console
- [ ] Buka https://search.google.com/search-console
- [ ] Add property → pilih "Domain" → `chromapalette.com`
- [ ] Verifikasi via DNS TXT record (direkomendasikan, mencakup www + subdomain sekaligus)
  - Ambil record TXT dari GSC, tambahkan di registrar/DNS hosting domain
  - Contoh: `google-site-verification=XXXXXXX`
- [ ] Submit sitemap: `https://chromapalette.com/sitemap.xml`
- [ ] Cek "URL Inspection" untuk `https://www.chromapalette.com/` → Request Indexing
- [ ] Cek coverage report tiap beberapa hari

### 1.2 Google Analytics 4 (GA4)
- [ ] Buka https://analytics.google.com → buat property GA4
- [ ] Copy Measurement ID (format `G-XXXXXXXXXX`)
- [ ] Pasang script GA4 di `<head>` semua halaman (lihat "Integrasi teknis" di bawah)
- [ ] Verifikasi data real-time muncul

### 1.3 Bing Webmaster
- [ ] https://www.bing.com/webmasters → tambah situs
- [ ] Import dari GSC (tinggal klik, gratis & cepat)
- [ ] Submit sitemap yang sama

### 1.4 Aset sosial (dibutuhkan OG image + AdSense)
- [ ] Buat `assets/img/og-default.png` (1200×630) — logo + tagline
- [ ] Buat `assets/img/apple-touch-icon.png` (180×180)
- [ ] Pastikan `assets/img/favicon.svg` terpanggil (sudah ada)

---

## FASE 2 — Konten (minggu 2–4, PALING PENTING)

Tujuan: membangun konten substantif. Ini menggerakkan SEO **dan** AdSense sekaligus.

### 2.1 Perkaya konten tiap halaman tool
Tambahkan 300–600 kata konten teks **di bawah/beside widget** di tiap halaman:

- [x] `/color-contrast-checker/` — WCAG AA/AAA, luminance, rasio (16 Okt 2026)
- [x] `/hex-to-rgb/` — HEX vs RGB vs HSL, kapan pakai yang mana (16 Okt 2026)
- [x] `/color-shades-generator/` — tint/shade/ramp, use-case design system (16 Okt 2026)
- [x] `/color-palette-generator/` — teori harmoni warna (analogous, complementary, triadic) (16 Okt 2026)
- [x] `/gradient-generator/` — linear vs radial, tips + code example (16 Okt 2026)
- [x] `/color-palettes/` — 60-30-10 rule, color psychology, filter/like feature (16 Okt 2026)

Struktur per halaman (rekomendasi):
1. `<h2>` heading berbasis keyword
2. 2–4 paragraf penjelasan
3. List / tabel singkat
4. `<details>` FAQ (untuk schema FAQPage)

### 2.2 Buat blog `/blog/`
- [x] Buat halaman index `/blog/` (listing artikel) (16 Okt 2026)
- [x] Tulis 5–8 artikel long-tail (masing-masing 800–1500 kata) (16 Okt 2026):

| # | Judul | Target keyword | Status |
|---|-------|----------------|--------|
| 1 | WCAG Contrast Ratio Explained: The Formulas Behind Accessible Color | "wcag contrast ratio" | [x] Live |
| 2 | HEX vs RGB vs HSL: When to Use Each Color Format in CSS | "hex vs rgb vs hsl" | [x] Live |
| 3 | How to Build an Accessible Color Palette for UI Design | "accessible color palette" | [x] Live |
| 4 | CSS Gradients: Linear vs Radial — A Complete Guide with Examples | "css gradient linear radial" | [x] Live |
| 5 | Color Contrast AA vs AAA: What's the Difference and Which Should You Target? | "contrast checker aa aaa" | [x] Live |
| 6 | Tints, Shades, and Tones: The Designer's Guide to Color Scales | "tint shade color" | [x] Live |
| 7 | Color Theory for UI Designers: A Practical Introduction | "color theory ui" | [x] Live |
| 8 | How to Convert HEX to RGB (and Back) by Hand | "hex to rgb" | [x] Live |

- [x] Tiap artikel: H1 + meta description unik, subheading, internal link ke tool terkait (16 Okt 2026)
- [x] Schema `Article` + `BreadcrumbList` JSON-LD di semua artikel blog (16 Okt 2026)
- [x] Sitemap.xml diperbarui mencakup `/blog/` dan ke-8 artikel (16 Okt 2026)
- [x] Header & footer navigasi seluruh situs diperbarui dengan link ke `/blog/` (16 Okt 2026)

### 2.3 Schema tambahan
- [x] `FAQPage` JSON-LD di 6 tool page (16 Okt 2026)
- [x] `FAQPage` JSON-LD di homepage, 6 pertanyaan (3 Des 2026)
- [x] `BreadcrumbList` JSON-LD di halaman tool (sudah ada di semua tool page)
- [x] `SoftwareApplication` atau `WebApplication` di homepage — `WebApplication` ditambahkan (3 Des 2026)

### 2.4 Homepage (tambahan 3 Des 2026 — menutup celah penolakan AdSense)
- [x] Homepage diperkaya: cara pakai, WCAG contrast, membangun palet, privasi client-side (~730 kata baru, total ~1.100 kata; sebelumnya ~380 kata)
- [x] FAQ homepage diperluas 3 → 6 pertanyaan, dengan internal link ke tool + blog
- [x] Privacy Policy diperbarui: menyebut Google AdSense eksplisit, cookie DoubleClick, link opt-out (Ads Settings + aboutads.info), banner consent EEA/UK; "five tools" → "six tools"

---

## FASE 3 — Otoritas & Trafik (berkelanjutan)

- [ ] Share ke komunitas: Dev.to, Reddit r/webdev + r/design, Product Hunt, Hacker News (hati-hati self-promo, beri nilai dulu)
- [ ] Internal linking: tiap artikel link ke 2–3 tool terkait, dan sebaliknya
- [ ] Pastikan internal link memakai path absolut yang benar (`/tool/`)
- [ ] Monitor GSC: keyword apa yang mulai muncul → perkuat konten di situ
- [ ] Perbaiki halaman dengan CTR rendah tapi impression tinggi (optimasi title/desc)

---

## FASE 4 — AdSense (setelah konten + trafik siap)

### Syarat sebelum daftar
- [ ] Konten substantif (Fase 2 selesai) — syarat #1 penolakan
- [ ] Privacy Policy + About + Contact + Terms sudah live (sudah ada)
- [ ] Situs terindeks Google
- [ ] Ada trafik organik (makin banyak makin besar peluang)
- [ ] Domain sudah berumur beberapa minggu + konten konsisten

### Langkah pendaftaran
- [ ] https://adsense.google.com → Sign up
- [ ] Isi alamat situs `chromapalette.com`
- [ ] Verifikasi alamat & pembayaran (butuh alamat fisik + bank)
- [x] Copy kode AdSense (`adsbygoogle.js` + snippet) — `ca-pub-6861970842221337` (3 Des 2026)
- [x] Tempel kode di `<head>` semua halaman (lihat "Integrasi teknis") — terpasang di 28 halaman, masing-masing tepat 1x, terverifikasi 3 Des 2026 (tidak termasuk `tests/color.test.html`)
- [ ] Submit review → tunggu 2–4 minggu (bisa lebih) — **JANGAN dulu: tunggu indeks + trafik (lihat koreksi 3 Des 2026 di atas)**

### Setelah approve
- [ ] Aktifkan **Auto Ads** (paling mudah) ATAU
- [ ] Pasang unit manual di tempat strategis (hindari menutupi tool)
- [ ] Update Privacy Policy untuk menyebut iklan + cookie (lihat catatan)
- [x] Pasang `ads.txt` di root: `google.com, pub-6861970842221337, DIRECT, f08c47fec0942fa0` (18 Okt 2026)

### Catatan penting
- **Jangan daftar AdSense sekarang** — konten masih tipis, hampir pasti ditolak & bisa bikin domain "tercatat".
- AdSense punya persyaratan konten orisinal + navigasi jelas + tidak "under construction".
- Tool interaktif bisa dianggap "konten tipis" jika tanpa teks pendukung — itulah kenapa Fase 2 wajib dulu.

---

## Integrasi teknis (snippet siap pakai)

### GA4 (tempel di `<head>`, sebelum `</head>`)
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```
> Ganti `G-XXXXXXXXXX` dengan Measurement ID kamu.

### AdSense (tempel di `<head>`, sebelum `</head>`)
```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
```
> Ganti `ca-pub-XXXXXXXXXXXXXXXX` dengan ID publisher kamu.

### ads.txt (file di root, kontennya)
```
google.com, pub-6861970842221337, DIRECT, f08c47fec0942fa0
```

### FAQPage JSON-LD (contoh, tempel di halaman yang punya FAQ)
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Do I need an account to use these tools?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Every tool runs entirely in your browser."
      }
    }
  ]
}
</script>
```

### BreadcrumbList JSON-LD (contoh)
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {"@type":"ListItem","position":1,"name":"Home","item":"https://chromapalette.com/"},
    {"@type":"ListItem","position":2,"name":"About","item":"https://chromapalette.com/about/"}
  ]
}
</script>
```

---

## Prioritas eksekusi (ringkasan)

1. ⬛ **Fase 1** — GSC + GA4 + Bing (fondasi, butuh akun Google kamu)
2. ⬛ **Fase 2** — konten tool page + blog (bisa saya kerjakan di kode)
3. ⬛ **Fase 3** — distribusi & internal link
4. ⬛ **Fase 4** — daftar AdSense (baru setelah 2 selesai)

> Item bertanda "butuh akun Google kamu" harus kamu lakukan sendiri (saya tidak punya akses ke akun Google/AdSense kamu). Item teknis kode (meta, schema, blog, konten, ads.txt) bisa saya kerjakan langsung lalu commit + push (auto-deploy Vercel).
