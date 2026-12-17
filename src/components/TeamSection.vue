<script setup>
import { TEAM } from '../data/team.js'
</script>

<template>
  <section id="tim" class="border-b border-charcoal dark:border-gridmajor transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p class="font-mono-tech text-[11px] uppercase tracking-widest text-construction dark:text-ice mb-3">04 / Tim</p>
          <h2 class="font-serif text-2xl sm:text-3xl font-semibold text-charcoal dark:text-paper">Tiga bidang kerja</h2>
        </div>
        <p class="text-xs text-charcoal/60 dark:text-paper/60 max-w-xs leading-relaxed">Tim kecil, satu alur kerja. Tiap proyek ditangani lintas bidang ini.</p>
      </div>
      <div class="grid sm:grid-cols-3 border-t border-l border-charcoal dark:border-gridmajor">
        <div v-for="(role, i) in TEAM" :key="role.bidang" class="border-b border-r border-charcoal dark:border-gridmajor p-6 flex items-start gap-4">
          <span class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/40 dark:text-paper/40 pt-1">{{ String(i + 1).padStart(2, '0') }}</span>
          <div>
            <p class="font-serif text-lg font-semibold text-charcoal dark:text-paper">{{ role.bidang }}</p>
            <p class="mt-1 text-sm text-charcoal/70 dark:text-paper/70 leading-relaxed">{{ role.lingkup }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
