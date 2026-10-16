# Design Brief — "Color Tools for Designers" (Web App)

## Ringkasan Produk

Kumpulan **5 tool warna gratis** untuk desainer, developer front-end, dan content creator. Semua berjalan 100% di browser (client-side, tanpa server/akun), cepat, ringan, dan bebas iklan mengganggu. Website berbahasa Inggris, mengikuti standar aksesibilitas **WCAG 2.2 AA**.

**Pitch singkat:** *"Satu tempat untuk semua kebutuhan warna Anda — cek kontras, konversi format, buat shade, generate palette, dan desain gradient. Gratis, privat, tanpa daftar."*

## Target Pengguna (Persona)

1. **UI/UX Designer** — butuh cek kontras WCAG cepat, generate palette harmonis, share via URL ke tim.
2. **Front-end Developer** — butuh konversi HEX/RGB/HSL dan copy CSS variables/gradient langsung.
3. **Content Creator / Marketing** — butuh palette & gradient instan untuk konten sosmed.
4. **Aksesibilitas-aware developer** — butuh hasil kontras akurat untuk compliance.

## 5 Tool (Halaman Utama)

| # | Tool | Slug | Fungsi Inti |
|---|---|---|---|
| 1 | Color Contrast Checker | `/color-contrast-checker/` | Cek rasio kontras 2 warna vs WCAG AA/AAA (teks normal, teks besar, komponen UI). Preview live + tombol swap. |
| 2 | HEX/RGB/HSL Converter | `/hex-to-rgb/` | Konversi 3 format sinkron + color picker + copy per format. |
| 3 | Color Shades Generator | `/color-shades-generator/` | Ramp tint/shade dari 1 warna (mode mix atau HSL), copy HEX/CSS var/JSON. |
| 4 | Color Palette Generator | `/color-palette-generator/` | Generate palette harmonis (3–8 warna) dengan lock/unlock per warna + anti-duplikat. |
| 5 | CSS Gradient Generator | `/gradient-generator/` | Buat linear/radial gradient visual, copy CSS siap pakai + preset. |

**Pola UX konsisten untuk semua tool:**
- Tool interaktif di atas, konten penjelasan (how-to + FAQ) di bawah.
- **Setiap state bisa dibagikan via URL** (query params) — fitur pembeda.
- Copy-to-clipboard dengan feedback visual + `aria-live`.
- Input validasi inline, error jelas (tidak cuma warna).

## Arah Visual & Mood

- **Mood:** Modern, bersih, profesional, sedikit playful. Terasa "utility pro" tapi ramah.
- **Referensi gaya:** Linear, Raycast, Vercel, Coolors, Polypane — minimal, banyak whitespace, fokus pada fungsi.
- **Karakter:** Color swatch adalah "hero" — warna harus tampil besar dan akurat, bukan tenggelam di dekorasi.
- **Hindari:** emoji sebagai ikon (pakai SVG), shadow berlebihan, gradient dekoratif pada body, clutter.

## Design System (sudah ada — silakan poles, jangan ubah logika)

Token saat ini (CSS custom properties):
- **Brand:** biru `#2563eb` (tombol utama), link `#1d4ed8`, focus ring `#1d4ed8`.
- **Neutral:** bg `#ffffff`, surface `#f6f7f9`, border `#e2e5ea`, text `#14171c`, muted `#4b5563`.
- **Semantic:** success `#067647`, danger `#b42318`.
- **Dark mode** otomatis (`prefers-color-scheme`) sudah tersedia.
- **Typography:** system-ui stack (belum pakai webfont — kandidat: Plus Jakarta Sans / Inter).
- **Radius:** 12px. **Spacing:** 8px scale. **Max width:** 1120px.
- **Motion:** 150–200ms, easing `cubic-bezier(.4,0,.2,1)`, hormati `prefers-reduced-motion`.

## Requirements Teknis & Aksesibilitas (WAJIB)

- Static site, vanilla HTML/CSS/JS (tanpa framework, tanpa build step).
- **WCAG 2.2 AA**: semua kontras ≥ 4.5:1 (teks), 3:1 (UI); `:focus-visible` jelas; skip-link; satu `h1`; heading terurut; label pada semua input; touch target ≥ 44px.
- Responsive: 375px, 768px, 1024px, 1440px.
- SEO: meta description, canonical, Open Graph, JSON-LD (WebApplication + BreadcrumbList).
- Semua input user ditulis aman (no XSS via innerHTML).

## Yang Saya Butuhkan dari Anda (AI Agent)

1. **Polish visual** design system (typography pairing, spacing, komponen swatch/button/card) — tetap jaga fungsionalitas.
2. **Logo/wordmark** SVG untuk brand "Color Tools for Designers".
3. **Favicon & OG image** (`og-default.png`, `apple-touch-icon.png`).
4. **Halaman homepage** yang menarik (hero + grid tool cards).
5. Saran **micro-interactions** (hover, copy feedback, lock toggle) yang halus dan accessible.

**Constraint:** Jangan ubah struktur HTML yang sudah ada (ID/class yang dipakai JS). Kirim saran sebagai CSS override / komponen baru / mockup, bukan rewrite total.
