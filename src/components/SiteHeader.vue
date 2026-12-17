<script setup>
import { ref } from 'vue'

defineProps({
  info: { type: Object, required: true },
})

const mobileMenuOpen = ref(false)

function closeMenu() {
  mobileMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 bg-paper border-b border-charcoal">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
      <a href="#beranda" class="flex items-center gap-3 shrink-0">
        <img
          v-if="info.logo_url"
          :src="info.logo_url"
          :alt="info.nama_perusahaan"
          class="h-8 w-8 object-cover border border-charcoal"
          width="32"
          height="32"
        />
        <span
          v-else
          class="h-8 w-8 border border-charcoal flex items-center justify-center font-mono-tech text-[10px] font-medium tracking-wider"
          aria-hidden="true"
        >RK</span>
        <span class="font-serif font-bold text-lg tracking-tight leading-none">
          {{ info.nama_perusahaan || 'Rakit Kerja' }}
        </span>
      </a>

      <nav class="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
        <a href="#tentang" class="px-3 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/70 hover:text-charcoal hover:bg-charcoal/5 transition-colors duration-100">Tentang</a>
        <a href="#layanan" class="px-3 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/70 hover:text-charcoal hover:bg-charcoal/5 transition-colors duration-100">Layanan</a>
        <a href="#portofolio" class="px-3 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/70 hover:text-charcoal hover:bg-charcoal/5 transition-colors duration-100">Portofolio</a>
        <a href="#tim" class="px-3 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/70 hover:text-charcoal hover:bg-charcoal/5 transition-colors duration-100">Tim</a>
        <a href="#kontak" class="ml-2 px-4 py-2.5 bg-terracotta text-white font-mono-tech text-[11px] uppercase tracking-wider hover:bg-charcoal transition-colors duration-100">Jadwalkan diskusi</a>
      </nav>

      <button
        @click="mobileMenuOpen = !mobileMenuOpen"
        class="md:hidden p-2 -mr-2 text-charcoal hover:bg-charcoal/5 transition-colors duration-100"
        :aria-expanded="mobileMenuOpen"
        aria-controls="mobile-menu"
        aria-label="Buka atau tutup menu"
      >
        <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>

    <div v-if="mobileMenuOpen" id="mobile-menu" class="md:hidden border-t border-charcoal bg-paper px-4 py-3">
      <a @click="closeMenu" href="#tentang" class="block py-3 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/80 hover:text-charcoal border-b border-gridminor">Tentang</a>
      <a @click="closeMenu" href="#layanan" class="block py-3 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/80 hover:text-charcoal border-b border-gridminor">Layanan</a>
      <a @click="closeMenu" href="#portofolio" class="block py-3 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/80 hover:text-charcoal border-b border-gridminor">Portofolio</a>
      <a @click="closeMenu" href="#tim" class="block py-3 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/80 hover:text-charcoal border-b border-gridminor">Tim</a>
      <a @click="closeMenu" href="#kontak" class="block mt-3 py-3 px-4 text-center bg-terracotta text-white font-mono-tech text-[11px] uppercase tracking-wider">Jadwalkan diskusi</a>
    </div>
  </header>
</template>
