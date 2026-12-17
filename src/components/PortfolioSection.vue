<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  portofolio: { type: Array, required: true },
})

const activeKategori = ref('Semua')

const kategoriPortofolio = computed(() => {
  const set = new Set(props.portofolio.map((p) => p.kategori).filter(Boolean))
  return ['Semua', ...Array.from(set)]
})

const filteredPortofolio = computed(() => {
  if (activeKategori.value === 'Semua') return props.portofolio
  return props.portofolio.filter((p) => p.kategori === activeKategori.value)
})

// Ambil API key dari environment (akan di-replace Vite saat build)
const SCREENSHOT_API_KEY = import.meta.env.VITE_SCREENSHOT_API_KEY || ''
const screenshotBaseURL = `https://api.screenshotmachine.com/?key=${SCREENSHOT_API_KEY}&url=`
</script>

<template>
  <section id="portofolio" class="border-b border-charcoal">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p class="font-mono-tech text-[11px] uppercase tracking-widest text-construction mb-3">03 / Studi kasus</p>
          <h2 class="font-serif text-2xl sm:text-3xl font-semibold">Proyek yang sudah berjalan</h2>
        </div>
        <div class="flex flex-wrap gap-2" role="group" aria-label="Filter kategori portofolio">
          <button
            v-for="kat in kategoriPortofolio"
            :key="kat"
            @click="activeKategori = kat"
            :aria-pressed="activeKategori === kat"
            :class="[
              'px-3.5 py-2 text-[10px] font-mono-tech uppercase tracking-wider transition-colors duration-100 border',
              activeKategori === kat
                ? 'bg-construction text-white border-construction'
                : 'bg-paper text-charcoal border-charcoal hover:bg-charcoal/5',
            ]"
          >
            {{ kat }}
          </button>
        </div>
      </div>

      <div v-if="filteredPortofolio.length" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <article v-for="proyek in filteredPortofolio" :key="proyek.id" class="border border-charcoal flex flex-col bg-paper">
          <div class="aspect-[4/3] border-b border-charcoal overflow-hidden">
            <!-- <img
              v-if="proyek.gambar_url"
              :src="proyek.gambar_url"
              :alt="proyek.judul"
              class="w-full h-full object-cover"
              width="600"
              height="450"
              loading="lazy"
            /> -->
            <img
              v-if="proyek.link_demo"
              :src="screenshotBaseURL + encodeURIComponent(proyek.link_demo) + '&dimension=600x450'"
              :alt="proyek.judul"
              class="w-full h-full object-cover"
              width="600"
              height="450"
              loading="lazy"
            />
            <div v-else class="w-full h-full thumb-grid flex items-center justify-center">
              <span class="font-mono-tech text-[11px] uppercase tracking-widest text-charcoal/40">{{ proyek.id }}</span>
            </div>
          </div>
          <div class="p-5 flex-1 flex flex-col">
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="font-mono-tech text-[10px] uppercase tracking-wider text-construction">{{ proyek.kategori }}</span>
              <span class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/50">{{ proyek.klien }}</span>
            </div>
            <h3 class="font-serif text-xl font-semibold">{{ proyek.judul }}</h3>
            <p class="mt-2 text-sm text-charcoal/75 leading-relaxed flex-1">{{ proyek.deskripsi }}</p>
            <a
              v-if="proyek.link_demo"
              :href="proyek.link_demo"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-5 inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-wider text-charcoal hover:text-terracotta transition-colors duration-100"
            >
              {{ proyek.kategori === 'Web App' ? 'Salin Gratis' : 'Lihat demo' }}
              <span class="w-4 h-px bg-current" aria-hidden="true"></span>
            </a>
          </div>
        </article>
      </div>

      <div v-else class="border border-charcoal p-8 text-center">
        <p class="font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/60">Belum ada proyek pada kategori ini.</p>
        <button
          @click="activeKategori = 'Semua'"
          class="mt-3 font-mono-tech text-[10px] uppercase tracking-wider text-construction hover:text-terracotta transition-colors duration-100"
        >Tampilkan semua</button>
      </div>
    </div>
  </section>
</template>
