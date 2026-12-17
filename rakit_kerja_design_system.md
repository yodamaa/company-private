---
name: "Rakit Kerja"
description: "Sistem desain lembar teknik presisi untuk studio aplikasi web, pencatatan keuangan, dan otomasi Google Workspace."
---

## Overview

Rakit Kerja menggunakan pendekatan **lembar gambar teknik dan buku besar presisi**: permukaan kertas hangat yang tenang, garis tipis 1px tanpa bayangan, sudut siku-siku yang tegas, serta tipografi serif editorial yang dipadukan dengan label teknis monospace. Estetika ini mencerminkan cara kerja tim kami yang transparan, terstruktur, dan berbasis data Google Sheets yang rapi—jauh dari kesan agensi digital yang penuh hiasan berlebihan.

Target audiensnya adalah pemilik atau manajer operasional klinik, kafe, dan distributor lokal yang membutuhkan sistem kerja ringan, laporan keuangan jelas, serta kejelasan biaya dan hasil sebelum memulai konsultasi.

## Colors

Palet berangkat dari kertas putih-hangat (`#FAF8F4`) dengan tinta arang pekat (`#18181A`) untuk keterbacaan tinggi. Biru konstruksi (`#00376B`) dan tint es pucat (`#EBF2FA`) menandai elemen interaktif serta area pratinjau sistem, sedangkan aksen merah terakota (`#C84B31`) dipakai hemat untuk nilai aktif atau penanda status sinkronisasi.

```yaml
colors:
  accent: "#C84B31"
  on-accent: "#FFFFFF"
  grid-minor: "#DDE4EE"
  grid-major: "#B8C6D9"
  success: "#1B6B46"
  on-success: "#FFFFFF"
  light:
    primary: "#00376B"
    on-primary: "#FFFFFF"
    primary-container: "#EBF2FA"
    on-primary-container: "#00376B"
    secondary: "#505F79"
    on-secondary: "#FFFFFF"
    secondary-container: "#E4EAF2"
    on-secondary-container: "#18181A"
    surface: "#FAF8F4"
    on-surface: "#18181A"
    surface-container-low: "#F4F1EA"
    surface-container: "#ECE8DF"
    surface-container-high: "#E3DFD4"
    on-surface-variant: "#424750"
    outline: "#18181A"
    outline-variant: "#C2C6D1"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
  dark:
    primary: "#A6C8FF"
    on-primary: "#003060"
    primary-container: "#1A4E8A"
    on-primary-container: "#EBF2FA"
    secondary: "#B7C7E5"
    on-secondary: "#213148"
    secondary-container: "#384760"
    on-secondary-container: "#E2E2E8"
    surface: "#141619"
    on-surface: "#E2E2E8"
    surface-container-low: "#1A1C20"
    surface-container: "#1E2024"
    surface-container-high: "#282A2E"
    on-surface-variant: "#C2C6D1"
    outline: "#8C919B"
    outline-variant: "#424750"
    error: "#FFB4AB"
    on-error: "#690005"
```

## Typography

**Crimson Pro** dipakai untuk judul display dan subjudul editorial guna memberi bobot dan ketenangan. **PT Sans** menangani paragraf isi agar mudah dipindai dalam Bahasa Indonesia. **IBM Plex Mono** digunakan dalam huruf kapital berjarak (`tracking-wider`) untuk navigasi, kode layanan, metrik KPI, label formulir, dan catatan kaki teknis.

```yaml
typography:
  display-lg:
    fontFamily: "Crimson Pro"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 62px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Crimson Pro"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Crimson Pro"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-md:
    fontFamily: "PT Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "PT Sans"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  body-md:
    fontFamily: "PT Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
    letterSpacing: 0px
  label-md:
    fontFamily: "IBM Plex Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.75px
  label-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 15px
    letterSpacing: 0.75px
```

## Layout & Spacing

Tata letak mengikuti **kisi modular penuh (full-bleed drafting grid)** dengan sel-sel berbatasan garis tipis 1px tanpa celah luar, lalu memberi ruang bernapas di dalam setiap sel. Bagian atas menampilkan panel hero berpola kertas grafik, diikuti pembagian 2:1 (profil & visi di kiri, 3–4 batang metrik di kanan), lalu daftar layanan & studi kasus bergaris tipis, serta strip tim dan formulir konsultasi di bagian bawah.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 32px
```

## Elevation & Depth

Semua permukaan bersifat **datar total (flat)**: dilarang menggunakan *drop shadow*, gradien latar, maupun *backdrop blur*. Kedalaman dan pemisahan hierarki dicapai murni melalui garis tipis 1px (`outline-variant` untuk sekat internal, `outline` untuk batas tegas), perbedaan warna permukaan (`surface` vs `surface-container-low` vs `primary-container`), dan garis kisi kertas grafik pada panel hero.

## Shapes

Setiap panel, tombol, kartu, kolom input, dan sel metrik menggunakan **sudut siku-siku tajam (`0px`)**. Pengecualian hanya diberikan pada titik penanda geometris atau indikator lingkaran kompas (`rounded-full`) yang bersifat dekoratif teknis.

```yaml
rounded:
  sm: 0px
  DEFAULT: 0px
  md: 0px
  lg: 0px
  xl: 0px
  full: 9999px
```

## Motion & Micro-interaction

Halaman tampil statis dan tenang saat dimuat. Interaksi berfokus pada umpan balik instan ketika tombol atau tab filter diarahkan/diklik: warna latar sel berganti solid dengan teks kontras putih kertas dalam 100ms tanpa pergeseran tata letak.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Nada bicara:** Lugas, membumi, jujur terhadap lingkup kerja, dan berorientasi pada hasil operasional nyata (contoh: *"Laporan kas harian otomatis masuk ke Google Sheets tiap pukul 21.00"* — hindari kata *"Revolusioner"* atau *"Solusi Masa Depan"*).
- **Kapitalisasi:** *Sentence case* untuk judul editorial dan paragraf; *UPPERCASE* khusus untuk label monospace teknis (`label-md`, `label-sm`).
- **Label tombol:** Gunakan frasa kata kerja yang jelas tujuannya (`Jadwalkan Diskusi 20 Menit`, `Salin Email`, `Lihat Studi Kasus`).
- **Angka & format:** Gunakan `tabular-nums` untuk seluruh angka metrik, durasi pengerjaan, dan estimasi biaya dalam Rupiah.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
