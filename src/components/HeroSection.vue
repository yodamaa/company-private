<script setup>
defineProps({
  info: { type: Object, required: true },
  isUsingFallback: { type: Boolean, default: false },
})
</script>

<template>
  <div
    v-if="isUsingFallback"
    class="bg-ice border-b border-construction text-construction text-xs py-2.5 px-4 text-center"
  >
    <span class="font-mono-tech uppercase tracking-wider text-[10px]">Mode pratinjau</span>
    <span class="mx-2 text-construction/40">/</span>
    Data contoh. Isi <code class="font-mono-tech font-medium bg-paper px-1 border border-construction/30">VITE_API_URL</code>
    dengan URL deployment Apps Script <code class="font-mono-tech">/exec</code> untuk terhubung ke Google Sheets.
  </div>

  <section id="beranda" class="relative overflow-hidden bg-paper hero-grid border-b border-charcoal">
    <div
      v-if="info.hero_image_url"
      class="absolute inset-0 bg-cover bg-center opacity-10"
      :style="{ backgroundImage: `url(${info.hero_image_url})` }"
    ></div>

    <span class="hidden sm:block absolute top-4 left-4 w-4 h-4 border-t border-l border-charcoal/30" aria-hidden="true"></span>
    <span class="hidden sm:block absolute top-4 right-4 w-4 h-4 border-t border-r border-charcoal/30" aria-hidden="true"></span>
    <span class="hidden sm:block absolute bottom-4 left-4 w-4 h-4 border-b border-l border-charcoal/30" aria-hidden="true"></span>
    <span class="hidden sm:block absolute bottom-4 right-4 w-4 h-4 border-b border-r border-charcoal/30" aria-hidden="true"></span>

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
          <a href="#kontak" class="px-6 py-3.5 bg-terracotta text-white font-mono-tech text-[11px] uppercase tracking-wider hover:bg-charcoal transition-colors duration-100">
            Jadwalkan diskusi 20 menit
          </a>
          <a href="#portofolio" class="px-6 py-3.5 border border-charcoal text-charcoal font-mono-tech text-[11px] uppercase tracking-wider hover:bg-charcoal hover:text-paper transition-colors duration-100">
            Lihat studi kasus
          </a>
        </div>
      </div>
    </div>

    <div class="hidden lg:block absolute right-8 bottom-8 text-right font-mono-tech text-[10px] uppercase tracking-widest text-charcoal/40 leading-relaxed" aria-hidden="true">
      <p>Lembar 01 / Profil</p>
      <p>Grid 24 px / Skala 1:1</p>
      <p>Rev. 2026.01</p>
    </div>
  </section>
</template>
