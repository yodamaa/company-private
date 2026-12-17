<script setup>
import { computed } from 'vue'

const props = defineProps({
  info: { type: Object, required: true },
})

const year = computed(() => new Date().getFullYear())
</script>

<template>
  <footer class="bg-paper dark:bg-charcoal transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/50 dark:text-paper/50">
        &copy; {{ year }} {{ info.nama_perusahaan || 'Rakit Kerja' }}
      </p>
      <div class="flex items-center gap-5">
        <a v-if="info.instagram" :href="info.instagram" target="_blank" rel="noopener noreferrer" class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60 dark:text-paper/60 hover:text-charcoal dark:hover:text-paper transition-colors duration-100">Instagram</a>
        <a v-if="info.linkedin" :href="info.linkedin" target="_blank" rel="noopener noreferrer" class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60 dark:text-paper/60 hover:text-charcoal dark:hover:text-paper transition-colors duration-100">LinkedIn</a>
        <a href="#beranda" class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/60 dark:text-paper/60 hover:text-charcoal dark:hover:text-paper transition-colors duration-100">Kembali ke atas</a>
      </div>
    </div>
  </footer>
</template>
