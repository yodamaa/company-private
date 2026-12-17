<script setup>
import { formatRupiah } from '../lib/format.js'

defineProps({
  layanan: { type: Array, required: true },
})
</script>

<template>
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
        <article
          v-for="(item, i) in layanan"
          :key="item.id"
          class="group border-b border-charcoal grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 py-6 hover:bg-charcoal/[0.03] transition-colors duration-100"
        >
          <div class="sm:col-span-1 font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/50">
            {{ String(i + 1).padStart(2, '0') }}
          </div>
          <div class="sm:col-span-8">
            <div class="flex flex-wrap items-center gap-3 mb-2">
              <img
                v-if="item.ikon_url"
                :src="item.ikon_url"
                :alt="item.judul"
                class="w-8 h-8 object-cover border border-charcoal"
                width="32"
                height="32"
              />
              <span
                v-else
                class="font-mono-tech text-[10px] uppercase tracking-wider text-construction border border-construction/30 px-2 py-0.5"
              >{{ item.id }}</span>
              <h3 class="font-serif text-xl font-semibold">{{ item.judul }}</h3>
            </div>
            <p class="text-sm text-charcoal/75 leading-relaxed max-w-xl">{{ item.deskripsi }}</p>
          </div>
          <div class="sm:col-span-3 flex sm:flex-col sm:items-end justify-between sm:justify-center gap-2 sm:text-right">
            <span class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/50">Mulai dari</span>
            <span class="font-mono-tech text-sm font-medium tabular-nums text-construction">{{ formatRupiah(item.harga_mulai) }}</span>
            <a href="#kontak" class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal hover:text-terracotta transition-colors duration-100">Diskusikan</a>
          </div>
        </article>
      </div>

      <div v-else class="border border-charcoal p-8 text-center">
        <p class="font-mono-tech text-[11px] uppercase tracking-wider text-charcoal/60">Belum ada layanan yang dimuat.</p>
        <p class="mt-2 text-sm text-charcoal/60">Tambahkan baris di tab Layanan pada Google Sheets.</p>
      </div>
    </div>
  </section>
</template>
