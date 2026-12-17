<script setup>
import { ref } from 'vue'
import ThemeToggle from './ThemeToggle.vue'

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
          :src="'/gemini-svg-logo.svg'"
          :alt="info.nama_perusahaan || 'Rakit Kerja'"
          class="h-8 w-auto"
          width="32"
          height="32"
        />
        <span class="font-serif font-bold text-lg tracking-tight leading-none">
          {{ info.nama_perusahaan || 'Rakit Kerja' }}
        </span>
      </a>

      <nav class="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
        <a href="#tentang" class="px-3 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/70 dark:text-paper/70 hover:text-charcoal dark:hover:text-paper hover:bg-charcoal/5 dark:hover:bg-paper/10 transition-colors duration-100">Tentang</a>
        <a href="#layanan" class="px-3 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/70 dark:text-paper/70 hover:text-charcoal dark:hover:text-paper hover:bg-charcoal/5 dark:hover:bg-paper/10 transition-colors duration-100">Layanan</a>
        <a href="#portofolio" class="px-3 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/70 dark:text-paper/70 hover:text-charcoal dark:hover:text-paper hover:bg-charcoal/5 dark:hover:bg-paper/10 transition-colors duration-100">Portofolio</a>
        <a href="#tim" class="px-3 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/70 dark:text-paper/70 hover:text-charcoal dark:hover:text-paper hover:bg-charcoal/5 dark:hover:bg-paper/10 transition-colors duration-100">Tim</a>
        <a href="#kontak" class="ml-2 px-4 py-2.5 bg-terracotta text-white font-mono-tech text-[11px] uppercase tracking-wider hover:bg-charcoal dark:hover:bg-terracotta/80 transition-colors duration-100">Jadwalkan diskusi</a>
        <!-- <div class="ml-2">
          <ThemeToggle />
        </div> -->
      </nav>

      <div class="flex items-center gap-2 md:hidden">
        <!-- <ThemeToggle /> -->
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="p-2 text-charcoal dark:text-paper hover:bg-charcoal/5 dark:hover:bg-paper/10 transition-colors duration-100"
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
    </div>

    <div v-if="mobileMenuOpen" id="mobile-menu" class="md:hidden border-t border-charcoal dark:border-gridmajor bg-paper dark:bg-charcoal px-4 py-3">
      <a @click="closeMenu" href="#tentang" class="block py-3 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/80 dark:text-paper/80 hover:text-charcoal dark:hover:text-paper border-b border-gridminor dark:border-charcoal">Tentang</a>
      <a @click="closeMenu" href="#layanan" class="block py-3 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/80 dark:text-paper/80 hover:text-charcoal dark:hover:text-paper border-b border-gridminor dark:border-charcoal">Layanan</a>
      <a @click="closeMenu" href="#portofolio" class="block py-3 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/80 dark:text-paper/80 hover:text-charcoal dark:hover:text-paper border-b border-gridminor dark:border-charcoal">Portofolio</a>
      <a @click="closeMenu" href="#tim" class="block py-3 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/80 dark:text-paper/80 hover:text-charcoal dark:hover:text-paper border-b border-gridminor dark:border-charcoal">Tim</a>
      <a @click="closeMenu" href="#kontak" class="block mt-3 py-3 px-4 text-center bg-terracotta text-white font-mono-tech text-[11px] uppercase tracking-wider">Jadwalkan diskusi</a>
    </div>
  </header>
</template>
