<template>
  <div>
<!-- Navbar -->
    <header class="sticky top-0 z-50 bg-paper border-b border-charcoal">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#beranda" class="flex items-center gap-3 shrink-0">
          <img v-if="info.logo_url" :src="info.logo_url" :alt="info.nama_perusahaan"
            class="h-8 w-8 object-cover border border-charcoal" width="32" height="32" />
          <span v-else
            class="h-8 w-8 border border-charcoal flex items-center justify-center font-mono-tech text-[10px] font-medium tracking-wider"
            aria-hidden="true">RK</span>
          <span class="font-serif font-bold text-lg tracking-tight leading-none">
            {{ info.nama_perusahaan || 'Rakit Kerja' }}
          </span>
        </a>

        <!-- Desktop Menu -->
        <nav class="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
          <a href="#tentang"
            class="px-3 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/70 hover:text-charcoal hover:bg-charcoal/5 transition-colors duration-100">Tentang</a>
          <a href="#layanan"
            class="px-3 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/70 hover:text-charcoal hover:bg-charcoal/5 transition-colors duration-100">Layanan</a>
          <a href="#portofolio"
            class="px-3 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/70 hover:text-charcoal hover:bg-charcoal/5 transition-colors duration-100">Portofolio</a>
          <a href="#tim"
            class="px-3 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/70 hover:text-charcoal hover:bg-charcoal/5 transition-colors duration-100">Tim</a>
          <a href="#kontak"
            class="ml-2 px-4 py-2.5 bg-terracotta text-white font-mono-tech text-[11px] uppercase tracking-wider hover:bg-charcoal transition-colors duration-100">Jadwalkan diskusi</a>
        </nav>

        <!-- Mobile Menu Toggle -->
        <button @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden p-2 -mr-2 text-charcoal hover:bg-charcoal/5 transition-colors duration-100"
          :aria-expanded="mobileMenuOpen" aria-controls="mobile-menu" aria-label="Buka atau tutup menu">
          <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
            aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <!-- Mobile Dropdown -->
      <div v-if="mobileMenuOpen" id="mobile-menu" class="md:hidden border-t border-charcoal bg-paper px-4 py-3">
        <a @click="mobileMenuOpen = false" href="#tentang"
          class="block py-3 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/80 hover:text-charcoal border-b border-gridminor">Tentang</a>
        <a @click="mobileMenuOpen = false" href="#layanan"
          class="block py-3 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/80 hover:text-charcoal border-b border-gridminor">Layanan</a>
        <a @click="mobileMenuOpen = false" href="#portofolio"
          class="block py-3 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/80 hover:text-charcoal border-b border-gridminor">Portofolio</a>
        <a @click="mobileMenuOpen = false" href="#tim"
          class="block py-3 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/80 hover:text-charcoal border-b border-gridminor">Tim</a>
        <a @click="mobileMenuOpen = false" href="#kontak"
          class="block mt-3 py-3 px-4 text-center bg-terracotta text-white font-mono-tech text-[11px] uppercase tracking-wider">Jadwalkan diskusi</a>
      </div>
    </header>

    <!-- Preview notice when API_URL is not reachable -->
    <div v-if="isUsingFallback"
      class="bg-ice border-b border-construction text-construction text-xs py-2.5 px-4 text-center">
      <span class="font-mono-tech uppercase tracking-wider text-[10px]">Mode pratinjau</span>
      <span class="mx-2 text-construction/40">/</span>
      Data contoh. Isi <code class="font-mono-tech font-medium bg-paper px-1 border border-construction/30">API_URL</code>
      dengan URL deployment Apps Script <code class="font-mono-tech">/exec</code> untuk terhubung ke Google Sheets.
    </div>

    <!-- Hero -->
    <section id="beranda" class="relative overflow-hidden bg-paper hero-grid border-b border-charcoal">
      <div v-if="info.hero_image_url" class="absolute inset-0 bg-cover bg-center opacity-10"
        :style="{ backgroundImage: `url(${info.hero_image_url})` }"></div>

      <!-- Corner registration marks: drafting sheet cue, identity motif -->
      <span class="hidden sm:block absolute top-4 left-4 w-4 h-4 border-t border-l border-charcoal/30"
        aria-hidden="true"></span>
      <span class="hidden sm:block absolute top-4 right-4 w-4 h-4 border-t border-r border-charcoal/30"
        aria-hidden="true"></span>
      <span class="hidden sm:block absolute bottom-4 left-4 w-4 h-4 border-b border-l border-charcoal/30"
        aria-hidden="true"></span>
      <span class="hidden sm:block absolute bottom-4 right-4 w-4 h-4 border-b border-r border-charcoal/30"
        aria-hidden="true"></span>

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div class="max-w-3xl">
          <p class="font-mono-tech text-[11px] uppercase tracking-widest text-construction mb-5 flex items-center gap-3">
            <span class="w-8 h-px bg-construction inline-block" aria-hidden="true"></span>
            Studio aplikasi web &amp; otomasi
          </p>
          <h1 class="font-serif text-3xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight text-charcoal">
            {{ info.tagline }}
          </h1>
          <p class="mt-6 text-base sm:text-lg text-charcoal/80 leading-relaxed max-w-2xl">
            {{ info.deskripsi_singkat }}
          </p>
          <div class="mt-9 flex flex-wrap gap-3">
            <a href="#kontak"
              class="px-6 py-3.5 bg-terracotta text-white font-mono-tech text-[11px] uppercase tracking-wider hover:bg-charcoal transition-colors duration-100">
              Jadwalkan diskusi 20 menit
            </a>
            <a href="#portofolio"
              class="px-6 py-3.5 border border-charcoal text-charcoal font-mono-tech text-[11px] uppercase tracking-wider hover:bg-charcoal hover:text-paper transition-colors duration-100">
              Lihat studi kasus
            </a>
          </div>
        </div>
      </div>

      <!-- Technical annotation, drafting-sheet cue -->
      <div
        class="hidden lg:block absolute right-8 bottom-8 text-right font-mono-tech text-[10px] uppercase tracking-widest text-charcoal/40 leading-relaxed"
        aria-hidden="true">
        <p>Lembar 01 / Profil</p>
        <p>Grid 24 px / Skala 1:1</p>
        <p>Rev. 2026.01</p>
      </div>
    </section>

    <!-- Loading skeleton -->
    <div v-if="loading" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24" role="status"
      aria-live="polite">
      <div class="border border-charcoal p-6 sm:p-10">
        <div class="h-3 w-24 bg-gridminor mb-5"></div>
        <div class="h-8 w-2/3 bg-gridminor mb-3"></div>
        <div class="h-8 w-1/2 bg-gridminor mb-6"></div>
        <div class="h-4 w-full max-w-xl bg-gridminor mb-2"></div>
        <div class="h-4 w-3/4 max-w-lg bg-gridminor"></div>
      </div>
      <p class="mt-4 font-mono-tech text-[11px] uppercase tracking-widest text-charcoal/60">Memuat data dari Google
        Sheets...</p>
    </div>

    <main v-else>
      <!-- Tentang + metrik (2:1) -->
      <section id="tentang" class="border-b border-charcoal">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid lg:grid-cols-3 border-x border-charcoal">
            <div class="lg:col-span-2 p-6 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-charcoal">
              <p class="font-mono-tech text-[11px] uppercase tracking-widest text-construction mb-4">01 / Tentang</p>
              <h2 class="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">{{ info.nama_perusahaan }}</h2>
              <p class="mt-5 text-charcoal/80 leading-relaxed whitespace-pre-line max-w-2xl">{{ info.tentang_kami }}
              </p>
              <div class="mt-8 grid sm:grid-cols-2 gap-4">
                <div class="border border-charcoal p-4">
                  <p class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60">Jam operasional</p>
                  <p class="mt-1.5 font-semibold text-sm">{{ info.jam_operasional || '-' }}</p>
                </div>
                <div class="border border-charcoal p-4">
                  <p class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60">Alamat</p>
                  <p class="mt-1.5 font-semibold text-sm">{{ info.alamat || '-' }}</p>
                </div>
              </div>
            </div>

            <div class="lg:col-span-1 flex flex-col">
              <div class="p-6 sm:p-8 border-b border-charcoal flex items-center justify-between gap-3">
                <p class="font-mono-tech text-[10px] uppercase tracking-widest text-charcoal/50">Ringkasan</p>
                <p class="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-wider"
                  :class="isUsingFallback ? 'text-terracotta' : 'text-success'">
                  <span class="w-1.5 h-1.5 rounded-full inline-block"
                    :class="isUsingFallback ? 'bg-terracotta' : 'bg-success'" aria-hidden="true"></span>
                  {{ isUsingFallback ? 'Data contoh' : 'Terhubung Sheets' }}
                </p>
              </div>
              <div class="flex-1 flex flex-col justify-center p-6 sm:p-8">
                <div class="space-y-5">
                  <div class="flex items-baseline justify-between gap-4 border-b border-gridmajor pb-4">
                    <span class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60">Layanan</span>
                    <span class="font-serif text-3xl font-semibold tabular-nums">{{ layanan.length }}</span>
                  </div>
                  <div class="flex items-baseline justify-between gap-4 border-b border-gridmajor pb-4">
                    <span class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60">Studi kasus</span>
                    <span class="font-serif text-3xl font-semibold tabular-nums">{{ portofolio.length }}</span>
                  </div>
                  <div class="flex items-baseline justify-between gap-4 border-b border-gridmajor pb-4">
                    <span class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60">Sumber
                      data</span>
                    <span class="font-serif text-3xl font-semibold tabular-nums">1</span>
                  </div>
                  <div class="flex items-baseline justify-between gap-4">
                    <span class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60">Diskusi
                      awal</span>
                    <span class="font-serif text-3xl font-semibold tabular-nums">20<span
                        class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/50 ml-1">mnt</span></span>
                  </div>
                </div>
                <p class="mt-6 font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/40 leading-relaxed">
                  Sumber: Google Sheets / Apps Script
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Layanan (daftar bergaris) -->
      <section id="layanan" class="border-b border-charcoal">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p class="font-mono-tech text-[11px] uppercase tracking-widest text-construction mb-3">02 / Layanan</p>
              <h2 class="font-serif text-2xl sm:text-3xl font-semibold">Yang bisa kami rakit</h2>
            </div>
            <p class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/50 max-w-xs leading-relaxed">
              Harga mulai, lingkup menyesuaikan kebutuhan
            </p>
          </div>

          <div v-if="layanan.length" class="border-t border-charcoal">
            <article v-for="(item, i) in layanan" :key="item.id"
              class="group border-b border-charcoal grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 py-6 hover:bg-charcoal/[0.03] transition-colors duration-100">
              <div class="sm:col-span-1 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/50">
                {{ String(i + 1).padStart(2, '0') }}
              </div>
              <div class="sm:col-span-8">
                <div class="flex flex-wrap items-center gap-3 mb-2">
                  <img v-if="item.ikon_url" :src="item.ikon_url" :alt="item.judul"
                    class="w-8 h-8 object-cover border border-charcoal" width="32" height="32" />
                  <span v-else
                    class="font-mono-tech text-[10px] uppercase tracking-wider text-construction border border-construction/30 px-2 py-0.5">{{ item.id }}</span>
                  <h3 class="font-serif text-xl font-semibold">{{ item.judul }}</h3>
                </div>
                <p class="text-sm text-charcoal/75 leading-relaxed max-w-xl">{{ item.deskripsi }}</p>
              </div>
              <div
                class="sm:col-span-3 flex sm:flex-col sm:items-end justify-between sm:justify-center gap-2 sm:text-right">
                <span class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/50">Mulai dari</span>
                <span class="font-mono-tech text-sm font-medium tabular-nums text-construction">{{ formatRupiah(item.harga_mulai) }}</span>
                <a href="#kontak"
                  class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal hover:text-terracotta transition-colors duration-100">Diskusikan</a>
              </div>
            </article>
          </div>

          <div v-else class="border border-charcoal p-8 text-center">
            <p class="font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/60">Belum ada layanan yang
              dimuat.</p>
            <p class="mt-2 text-sm text-charcoal/60">Tambahkan baris di tab Layanan pada Google Sheets.</p>
          </div>
        </div>
      </section>

      <!-- Portofolio (filter + grid) -->
      <section id="portofolio" class="border-b border-charcoal">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p class="font-mono-tech text-[11px] uppercase tracking-widest text-construction mb-3">03 / Studi kasus
              </p>
              <h2 class="font-serif text-2xl sm:text-3xl font-semibold">Proyek yang sudah berjalan</h2>
            </div>
            <div class="flex flex-wrap gap-2" role="group" aria-label="Filter kategori portofolio">
              <button v-for="kat in kategoriPortofolio" :key="kat" @click="activeKategori = kat" :aria-pressed="activeKategori === kat"
                :class="[
                  'px-3.5 py-2 text-[10px] font-mono-tech uppercase tracking-wider transition-colors duration-100 border',
                  activeKategori === kat
                    ? 'bg-construction text-white border-construction'
                    : 'bg-paper text-charcoal border-charcoal hover:bg-charcoal/5'
                ]">
                {{ kat }}
              </button>
            </div>
          </div>

          <div v-if="filteredPortofolio.length" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <article v-for="proyek in filteredPortofolio" :key="proyek.id"
              class="border border-charcoal flex flex-col bg-paper">
              <div class="aspect-[4/3] border-b border-charcoal overflow-hidden">
                <img v-if="proyek.gambar_url" :src="proyek.gambar_url" :alt="proyek.judul"
                  class="w-full h-full object-cover" width="600" height="450" loading="lazy" />
                <div v-else class="w-full h-full thumb-grid flex items-center justify-center">
                  <span class="font-mono-tech text-[11px] uppercase tracking-widest text-charcoal/40">{{ proyek.id
                    }}</span>
                </div>
              </div>
              <div class="p-5 flex-1 flex flex-col">
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span
                    class="font-mono-tech text-[10px] uppercase tracking-wider text-construction">{{ proyek.kategori }}</span>
                  <span class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/50">{{ proyek.klien
                    }}</span>
                </div>
                <h3 class="font-serif text-xl font-semibold">{{ proyek.judul }}</h3>
                <p class="mt-2 text-sm text-charcoal/75 leading-relaxed flex-1">{{ proyek.deskripsi }}</p>
                <a v-if="proyek.link_demo" :href="proyek.link_demo" target="_blank" rel="noopener noreferrer"
                  class="mt-5 inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-wider text-charcoal hover:text-terracotta transition-colors duration-100">
                  Lihat demo
                  <span class="w-4 h-px bg-current" aria-hidden="true"></span>
                </a>
              </div>
            </article>
          </div>

          <div v-else class="border border-charcoal p-8 text-center">
            <p class="font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/60">Belum ada proyek pada
              kategori ini.</p>
            <button @click="activeKategori = 'Semua'"
              class="mt-3 font-mono-tech text-[10px] uppercase tracking-wider text-construction hover:text-terracotta transition-colors duration-100">Tampilkan
              semua</button>
          </div>
        </div>
      </section>

      <!-- Tim / bidang kerja -->
      <section id="tim" class="border-b border-charcoal">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p class="font-mono-tech text-[11px] uppercase tracking-widest text-construction mb-3">04 / Tim</p>
              <h2 class="font-serif text-2xl sm:text-3xl font-semibold">Tiga bidang kerja</h2>
            </div>
            <p class="text-xs text-charcoal/60 max-w-xs leading-relaxed">Tim kecil, satu alur kerja. Tiap proyek
              ditangani lintas bidang ini.</p>
          </div>
          <div class="grid sm:grid-cols-3 border-t border-l border-charcoal">
            <div v-for="(role, i) in tim" :key="role.bidang"
              class="border-b border-r border-charcoal p-6 flex items-start gap-4">
              <span class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/40 pt-1">{{
                String(i + 1).padStart(2, '0') }}</span>
              <div>
                <p class="font-serif text-lg font-semibold">{{ role.bidang }}</p>
                <p class="mt-1 text-sm text-charcoal/70 leading-relaxed">{{ role.lingkup }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Kontak -->
      <section id="kontak" class="border-b border-charcoal">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 grid lg:grid-cols-12 gap-10">
          <div class="lg:col-span-5">
            <p class="font-mono-tech text-[11px] uppercase tracking-widest text-construction mb-3">05 / Kontak</p>
            <h2 class="font-serif text-2xl sm:text-3xl font-semibold">Mari mulai dari alur kerja Anda</h2>
            <p class="mt-4 text-sm text-charcoal/75 leading-relaxed max-w-md">Kirim pesan lewat formulir. Data masuk ke
              Google Sheets kami, lalu tim menghubungi Anda untuk menjadwalkan diskusi 20 menit.</p>

            <div class="mt-8 space-y-5">
              <div v-if="info.email">
                <p class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/50 mb-1">Email</p>
                <a :href="'mailto:' + info.email"
                  class="text-sm font-semibold text-construction hover:underline break-all">{{ info.email }}</a>
              </div>
              <div v-if="info.whatsapp">
                <p class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/50 mb-1">WhatsApp</p>
                <a :href="'https://wa.me/' + info.whatsapp" target="_blank" rel="noopener noreferrer"
                  class="text-sm font-semibold text-construction hover:underline">+{{ info.whatsapp }}</a>
              </div>
              <div v-if="info.alamat">
                <p class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/50 mb-1">Alamat</p>
                <p class="text-sm font-semibold text-charcoal">{{ info.alamat }}</p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-7">
            <form @submit.prevent="kirimPesan" class="border border-charcoal p-6 sm:p-8 space-y-5">
              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label for="nama" class="block font-mono-tech text-[10px] uppercase tracking-wider text-charcoal mb-1.5">Nama
                    lengkap *</label>
                  <input v-model="form.nama" id="nama" name="nama" type="text" required placeholder="Nama Anda"
                    class="w-full border border-charcoal bg-paper px-3.5 py-2.5 text-sm placeholder:text-charcoal/40 focus:border-terracotta" />
                </div>
                <div>
                  <label for="email" class="block font-mono-tech text-[10px] uppercase tracking-wider text-charcoal mb-1.5">Email</label>
                  <input v-model="form.email" id="email" name="email" type="email" placeholder="nama@email.com"
                    class="w-full border border-charcoal bg-paper px-3.5 py-2.5 text-sm placeholder:text-charcoal/40 focus:border-terracotta" />
                </div>
              </div>

              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label for="no_wa" class="block font-mono-tech text-[10px] uppercase tracking-wider text-charcoal mb-1.5">No.
                    WhatsApp</label>
                  <input v-model="form.no_wa" id="no_wa" name="no_wa" type="tel" placeholder="0812xxxxxxxx"
                    class="w-full border border-charcoal bg-paper px-3.5 py-2.5 text-sm placeholder:text-charcoal/40 focus:border-terracotta" />
                </div>
                <div>
                  <label for="subjek" class="block font-mono-tech text-[10px] uppercase tracking-wider text-charcoal mb-1.5">Subjek</label>
                  <input v-model="form.subjek" id="subjek" name="subjek" type="text"
                    placeholder="Contoh: aplikasi kasir"
                    class="w-full border border-charcoal bg-paper px-3.5 py-2.5 text-sm placeholder:text-charcoal/40 focus:border-terracotta" />
                </div>
              </div>

              <div>
                <label for="pesan" class="block font-mono-tech text-[10px] uppercase tracking-wider text-charcoal mb-1.5">Pesan
                  *</label>
                <textarea v-model="form.pesan" id="pesan" name="pesan" rows="4" required
                  placeholder="Ceritakan alur kerja yang ingin dirapikan..."
                  class="w-full border border-charcoal bg-paper px-3.5 py-2.5 text-sm placeholder:text-charcoal/40 focus:border-terracotta"></textarea>
              </div>

              <button type="submit" :disabled="submitting"
                class="w-full py-3.5 px-6 bg-terracotta text-white font-mono-tech text-[11px] uppercase tracking-wider hover:bg-charcoal disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-100">
                {{ submitting ? 'Mengirim...' : 'Jadwalkan diskusi sekarang' }}
              </button>

              <p v-if="submitMessage" :class="submitSuccess ? 'text-success' : 'text-[#BA1A1A]'" role="alert"
                class="font-mono-tech text-[11px] uppercase tracking-wider text-center pt-1 leading-relaxed">
                {{ submitMessage }}
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="bg-paper">
      <div
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/50">
          &copy; {{ year }} {{ info.nama_perusahaan || 'Rakit Kerja' }}
        </p>
        <div class="flex items-center gap-5">
          <a v-if="info.instagram" :href="info.instagram" target="_blank" rel="noopener noreferrer"
            class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60 hover:text-charcoal transition-colors duration-100">Instagram</a>
          <a v-if="info.linkedin" :href="info.linkedin" target="_blank" rel="noopener noreferrer"
            class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60 hover:text-charcoal transition-colors duration-100">LinkedIn</a>
          <a href="#beranda"
            class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60 hover:text-charcoal transition-colors duration-100">Kembali
            ke atas</a>
        </div>
      </div>
    </footer>

  <noscript>
    <div class="max-w-3xl mx-auto p-8 text-center">
      <p class="font-semibold">Halaman ini memerlukan JavaScript untuk memuat data dari Google Sheets.</p>
      <p class="mt-2 text-sm">Aktifkan JavaScript di peramban Anda, lalu muat ulang halaman.</p>
    </div>
  </noscript>
  </div>
</template>

<script>

import { ref, computed, onMounted } from 'vue'

const API_URL = "https://script.google.com/macros/s/AKfycby50EB8jdAHwoCeJxUbFOmvamn9VhsRTYAHLvgRgAaye3IrJiyzhzgN1HbSioLUd3Ep/exec";

const FALLBACK_DATA = {
  info: {
    nama_perusahaan: "Solusi Digital Nusantara",
    tagline: "Website, kasir, dan otomasi kerja dari Google Sheets",
    deskripsi_singkat: "Kami membuat aplikasi web dan alur kerja otomatis untuk toko, koperasi, dan usaha kecil. Konten situs ini dikelola lewat Google Sheets.",
    tentang_kami: "Tim kecil yang mengerjakan aplikasi web, pencatatan keuangan, dan otomasi Google Workspace. Teks dan daftar layanan di situs ini diambil dari Google Sheets, jadi bisa diperbarui tanpa menyentuh kode.",
    email: "halo@solusidigital.id",
    whatsapp: "6281234567890",
    alamat: "Jl. Sudirman No. 123, Jakarta Pusat",
    logo_url: "https://via.placeholder.com/150?text=LOGO",
    hero_image_url: "https://via.placeholder.com/1200x600?text=Company+Profile",
    jam_operasional: "Senin - Jumat, 09.00 - 17.00 WIB",
    instagram: "https://instagram.com/solusidigital",
    linkedin: "https://linkedin.com/company/solusidigital"
  },
  layanan: [
    { id: "LAY-001", judul: "Pembuatan Website Company Profile", deskripsi: "Situs web responsif untuk menampilkan profil usaha dengan pengelolaan data lewat Google Sheets.", ikon_url: "https://via.placeholder.com/64?text=Web", harga_mulai: "2500000" },
    { id: "LAY-002", judul: "Sistem Kasir & Pembukuan UMKM", deskripsi: "Pencatatan penjualan, pengeluaran, dan cek stok barang secara otomatis.", ikon_url: "https://via.placeholder.com/64?text=POS", harga_mulai: "1500000" },
    { id: "LAY-003", judul: "Otomasi Google Workspace & Apps Script", deskripsi: "Menghubungkan Google Sheets, Gmail, dan WhatsApp untuk pekerjaan rutin harian.", ikon_url: "https://via.placeholder.com/64?text=Auto", harga_mulai: "1000000" }
  ],
  portofolio: [
    { id: "PRT-001", judul: "Website Koperasi GVN", kategori: "Web Development", klien: "[Contoh] Koperasi GVN", deskripsi: "Sistem informasi profil koperasi dan backend manajemen anggota berbasis cloud.", gambar_url: "https://via.placeholder.com/600x400?text=Koperasi", link_demo: "" },
    { id: "PRT-002", judul: "Aplikasi Keuangan UANGKITA", kategori: "Web App", klien: "[Contoh] Produk Digital", deskripsi: "Aplikasi pencatatan keuangan keluarga mobile-friendly berbasis Google Sheets & Apps Script.", gambar_url: "https://via.placeholder.com/600x400?text=UANGKITA", link_demo: "" },
    { id: "PRT-003", judul: "Sistem Kasir UMKMKITA", kategori: "Web App", klien: "[Contoh] Produk Digital", deskripsi: "Aplikasi kasir, stok real-time, dan laporan laba rugi untuk pelaku usaha kecil.", gambar_url: "https://via.placeholder.com/600x400?text=UMKMKITA", link_demo: "" }
  ]
};

export default {
  data() {
    return {
      loading: true,
      mobileMenuOpen: false,
      isUsingFallback: false,
      info: {},
      layanan: [],
      portofolio: [],
      activeKategori: 'Semua',
      form: { nama: '', email: '', no_wa: '', subjek: '', pesan: '' },
      submitting: false,
      submitMessage: '',
      submitSuccess: false
    };
  },
  computed: {
    kategoriPortofolio() {
      const set = new Set(this.portofolio.map(p => p.kategori).filter(Boolean));
      return ['Semua', ...Array.from(set)];
    },
    filteredPortofolio() {
      if (this.activeKategori === 'Semua') return this.portofolio;
      return this.portofolio.filter(p => p.kategori === this.activeKategori);
    }
  },
  methods: {
    formatRupiah(nilai) {
      const angka = Number(String(nilai || 0).replace(/[^0-9-]/g, '')) || 0;
      return 'Rp' + angka.toLocaleString('id-ID');
    },
    async fetchData() {
      this.loading = true;
      if (!API_URL || !API_URL.startsWith('http')) {
        this.info = FALLBACK_DATA.info;
        this.layanan = FALLBACK_DATA.layanan;
        this.portofolio = FALLBACK_DATA.portofolio;
        this.isUsingFallback = true;
        this.loading = false;
        return;
      }
      try {
        const res = await fetch(`${API_URL}?action=all`);
        const json = await res.json();
        if (json.success && json.data) {
          this.info = json.data.info || {};
          this.layanan = json.data.layanan || [];
          this.portofolio = json.data.portofolio || [];
          if (this.info.nama_perusahaan) { document.title = this.info.nama_perusahaan; }
        } else { throw new Error(json.message || 'Gagal memuat data'); }
      } catch (err) {
        console.error(err);
        this.info = FALLBACK_DATA.info;
        this.layanan = FALLBACK_DATA.layanan;
        this.portofolio = FALLBACK_DATA.portofolio;
        this.isUsingFallback = true;
      } finally { this.loading = false; }
    },
    async kirimPesan() {
      if (!this.form.email && !this.form.no_wa) {
        this.submitSuccess = false;
        this.submitMessage = 'Mohon isi minimal Email atau No. WhatsApp.';
        return;
      }
      if (this.isUsingFallback) {
        this.submitSuccess = true;
        this.submitMessage = 'Mode pratinjau: pesan disimulasikan terkirim. Isi API_URL agar masuk ke tab Pesan di Google Sheets.';
        this.form = { nama: '', email: '', no_wa: '', subjek: '', pesan: '' };
        return;
      }
      this.submitting = true;
      this.submitMessage = '';
      try {
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(this.form)
        });
        const json = await res.json();
        this.submitSuccess = Boolean(json.success);
        this.submitMessage = json.message || 'Pesan diproses.';
        if (json.success) { this.form = { nama: '', email: '', no_wa: '', subjek: '', pesan: '' }; }
      } catch (err) {
        this.submitSuccess = false;
        this.submitMessage = 'Terjadi kesalahan jaringan. Silakan coba lagi.';
      } finally { this.submitting = false; }
    }
  },
  mounted() {
    this.fetchData();
  }
};

</script>
