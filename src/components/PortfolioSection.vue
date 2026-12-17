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

const lightbox = ref({ open: false, src: '', alt: '' })

function bukaLightbox(proyek) {
  if (!proyek.gambar_url) return
  lightbox.value = { open: true, src: proyek.gambar_url, alt: proyek.judul }
}

function tutupLightbox() {
  lightbox.value.open = false
}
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
            <button
              v-if="proyek.gambar_url"
              type="button"
              @click="bukaLightbox(proyek)"
              class="w-full h-full cursor-zoom-in"
              :aria-label="'Perbesar gambar ' + proyek.judul"
            >
              <img
                :src="proyek.gambar_url"
                :alt="proyek.judul"
                class="w-full h-full object-cover"
                width="600"
                height="450"
                loading="lazy"
              />
            </button>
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
              :href="proyek.kategori === 'Web App' ? proyek.link_salin : proyek.link_demo"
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

    <!-- Lightbox -->
    <Teleport to="body">
      <div
        v-if="lightbox.open"
        class="fixed inset-0 z-[999] flex items-center justify-center bg-charcoal/90 p-4"
        role="dialog"
        aria-modal="true"
        :aria-label="lightbox.alt"
        @click="tutupLightbox"
      >
        <button
          type="button"
          class="absolute top-4 right-4 text-paper text-2xl font-mono-tech leading-none hover:text-terracotta transition-colors duration-100"
          aria-label="Tutup"
          @click.stop="tutupLightbox"
        >&times;</button>
        <img
          :src="lightbox.src"
          :alt="lightbox.alt"
          class="max-w-full max-h-[85vh] border border-paper"
          @click.stop
        />
        <p class="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono-tech text-[11px] uppercase tracking-wider text-paper/80">
          {{ lightbox.alt }}
        </p>
      </div>
    </Teleport>
  </section>
</template>
