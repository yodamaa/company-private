# Rakit Kerja — Company Profile & Portal Otomasi

Landing page dan portal perusahaan **Rakit Kerja**, studio pengembang aplikasi web ringan, pembukuan UMKM, dan otomasi Google Workspace untuk klinik, kafe, dan distributor lokal.

Situs ini dibangun dengan **Vue 3 (Vite)** dan **Tailwind CSS**, dengan manajemen konten dinamis menggunakan **Google Sheets & Apps Script** (tanpa database tradisional, mudah dikelola lewat spreadsheet).

---

## Fitur Utama

- **Desain Sistem Rakit Kerja**: Menerapkan estetika *drafting paper* (`#FAF8F4`), garis grid teknis, tipografi *Crimson Pro*, *PT Sans*, dan *IBM Plex Mono*, dengan prinsip 0px radius (flat, tanpa shadow/gradien/blur berlebih).
- **Manenemen Konten via Google Sheets**: Data profil, layanan, dan portofolio dimuat secara asinkron dari endpoint Google Apps Script (`/exec?action=all`).
- **Mode Pratinjau Otomatis (Fallback)**: Jika URL API belum diatur, situs otomatis memuat data contoh (*mock data*) agar tetap bisa dijalankan secara instan.
- **Formulir Kontak Terhubung Sheets**: Pesan yang dikirim pengunjung langsung masuk ke tab Pesan di Google Sheets.
- **Portofolio Interaktif & Lightbox**:
  - Filter kategori proyek (Web Development, Web App, dll).
  - Label aksi dinamis: **"Salin Gratis"** untuk proyek *Web App* dan **"Lihat demo"** untuk kategori lain.
  - **Lightbox Modal**: Klik gambar proyek di portofolio untuk memperbesar dalam mode modal layar penuh.
- **Logo SVG Kustom**: Menggunakan ikon SVG kustom di navbar dengan *fallback* otomatis.

---

## Struktur Proyek

```text
src/
├── components/          # Komponen modular per bagian
│   ├── AboutSection.vue
│   ├── ContactSection.vue
│   ├── HeroSection.vue
│   ├── LoadingSkeleton.vue
│   ├── PortfolioSection.vue  # Fitur filter, label dinamis, & lightbox
│   ├── ServicesSection.vue
│   ├── SiteFooter.vue
│   ├── SiteHeader.vue        # Navigasi & logo SVG
│   └── TeamSection.vue
├── composables/         # Logika reaktif (Data fetching & form submission)
│   ├── useCompanyData.js
│   └── useContactForm.js
├── data/                # Data cadangan (fallback) dan tim
│   ├── fallback.js
│   └── team.js
├── lib/                 # Utility helpers (format rupiah, dll)
│   └── format.js
├── App.vue              # Komponen utama penampung section
├── main.js              # Entry point Vue 3
└── style.css            # Tailwind directives & grid custom CSS
public/
├── gemini-svg-logo.svg      # Logo ikon SVG
├── gemini-svg-full-logo.svg # Logo lengkap SVG
├── gvn.png, uangkita.png, umkmkita.png  # Gambar aset portofolio
```

---

## Cara Menjalankan (Development)

1. **Clone repository**:
   ```bash
   git clone https://github.com/yodamaa/company-private.git
   cd company-private
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Konfigurasi Environment (`.env`)**:
   Salin file `.env.example` menjadi `.env`:
   ```bash
   cp .env.example .env
   ```
   Isi variabel `VITE_API_URL` dengan URL Web App Google Apps Script Anda (opsional; jika dikosongkan, situs otomatis menggunakan data contoh):
   ```env
   VITE_API_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```

4. **Jalankan development server**:
   ```bash
   npm run dev
   ```
   Buka peramban di alamat lokal yang tertera (biasanya `http://localhost:5175`).

---

## Build untuk Produksi

```bash
npm run build
```
Hasil build berupa file statis akan tersimpan di dalam folder `dist/`, siap di-deploy ke Vercel, Netlify, GitHub Pages, atau server hosting statis lainnya.

---

## Lisensi & Hak Cipta

&copy; 2026 Rakit Kerja. Hak cipta dilindungi undang-undang.
