<script setup>
defineProps({
  info: { type: Object, required: true },
  layananCount: { type: Number, required: true },
  portofolioCount: { type: Number, required: true },
  isUsingFallback: { type: Boolean, default: false },
})
</script>

<template>
  <section id="tentang" class="border-b border-charcoal">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-3 border-x border-charcoal">
        <div class="lg:col-span-2 p-6 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-charcoal">
          <p class="font-mono-tech text-[11px] uppercase tracking-widest text-construction mb-4">01 / Tentang</p>
          <h2 class="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">{{ info.nama_perusahaan }}</h2>
          <p class="mt-5 text-charcoal/80 leading-relaxed whitespace-pre-line max-w-2xl">{{ info.tentang_kami }}</p>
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
            <p
              class="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-wider"
              :class="isUsingFallback ? 'text-terracotta' : 'text-success'"
            >
              <span
                class="w-1.5 h-1.5 rounded-full inline-block"
                :class="isUsingFallback ? 'bg-terracotta' : 'bg-success'"
                aria-hidden="true"
              ></span>
              {{ isUsingFallback ? 'Data contoh' : 'Terhubung Sheets' }}
            </p>
          </div>
          <div class="flex-1 flex flex-col justify-center p-6 sm:p-8">
            <div class="space-y-5">
              <div class="flex items-baseline justify-between gap-4 border-b border-gridmajor pb-4">
                <span class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60">Layanan</span>
                <span class="font-serif text-3xl font-semibold tabular-nums">{{ layananCount }}</span>
              </div>
              <div class="flex items-baseline justify-between gap-4 border-b border-gridmajor pb-4">
                <span class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60">Studi kasus</span>
                <span class="font-serif text-3xl font-semibold tabular-nums">{{ portofolioCount }}</span>
              </div>
              <div class="flex items-baseline justify-between gap-4 border-b border-gridmajor pb-4">
                <span class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60">Sumber data</span>
                <span class="font-serif text-3xl font-semibold tabular-nums">1</span>
              </div>
              <div class="flex items-baseline justify-between gap-4">
                <span class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60">Diskusi awal</span>
                <span class="font-serif text-3xl font-semibold tabular-nums">20<span class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/50 ml-1">mnt</span></span>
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
</template>
