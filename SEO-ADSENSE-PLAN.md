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

**Yang kurang (penghambat SEO & AdSense):**
- [ ] Konten teks tipis — tool page mayoritas cuma widget interaktif
- [ ] Belum ada blog / konten panjang (long-tail keyword)
- [ ] Belum terverifikasi di Search Console / Analytics
- [ ] `og:image` / `twitter:image` kosong (twitter:card = summary_large_image tapi tanpa gambar)
- [ ] Belum ada `apple-touch-icon.png`
- [ ] Belum ada schema `FAQPage` / `BreadcrumbList`
- [ ] Konten kurang untuk lolos review AdSense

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

- [ ] `/color-contrast-checker/` — apa itu WCAG AA/AAA, rumus luminance, cara baca rasio
- [ ] `/hex-to-rgb/` — penjelasan HEX vs RGB vs HSL, kapan pakai yang mana
- [ ] `/color-shades-generator/` — apa itu tint/shade/ramp, use-case design system
- [ ] `/color-palette-generator/` — teori harmoni warna (analogous, complementary, triadic)
- [ ] `/gradient-generator/` — linear vs radial, tips gradient yang baik
- [ ] `/color-palettes/` + `detail.html` — pastikan tiap palet punya title/desc unik

Struktur per halaman (rekomendasi):
1. `<h2>` heading berbasis keyword
2. 2–4 paragraf penjelasan
3. List / tabel singkat
4. `<details>` FAQ (untuk schema FAQPage)

### 2.2 Buat blog `/blog/`
- [ ] Buat halaman index `/blog/` (listing artikel)
- [ ] Tulis 5–8 artikel long-tail (masing-masing 800–1500 kata):

| # | Judul | Target keyword |
|---|-------|----------------|
| 1 | WCAG Contrast Ratio Explained (2.x formulas) | "wcag contrast ratio" |
| 2 | HEX vs RGB vs HSL — When to Use Which | "hex vs rgb vs hsl" |
| 3 | How to Build an Accessible Color Palette | "accessible color palette" |
| 4 | CSS Gradients: Linear vs Radial | "css gradient linear radial" |
| 5 | Color Contrast Checker: AA vs AAA | "contrast checker aa aaa" |
| 6 | Tints and Shades: A Designer's Guide | "tint shade color" |
| 7 | Color Theory Basics for UI Designers | "color theory ui" |
| 8 | How to Convert HEX to RGB by Hand | "hex to rgb" |

- [ ] Tiap artikel: H1 + meta description unik, subheading, internal link ke tool terkait

### 2.3 Schema tambahan
- [ ] `FAQPage` JSON-LD di halaman yang punya FAQ
- [ ] `BreadcrumbList` JSON-LD di halaman dalam (tool, blog, about)
- [ ] `SoftwareApplication` atau `WebApplication` di homepage (opsional)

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
- [ ] Copy kode AdSense (`adsbygoogle.js` + snippet)
- [ ] Tempel kode di `<head>` semua halaman (lihat "Integrasi teknis")
- [ ] Submit review → tunggu 2–4 minggu (bisa lebih)

### Setelah approve
- [ ] Aktifkan **Auto Ads** (paling mudah) ATAU
- [ ] Pasang unit manual di tempat strategis (hindari menutupi tool)
- [ ] Update Privacy Policy untuk menyebut iklan + cookie (lihat catatan)
- [ ] Pasang `ads.txt` di root: `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`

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
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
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
