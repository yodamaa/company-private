<script setup>
defineProps({
  info: { type: Object, required: true },
  form: { type: Object, required: true },
  submitting: { type: Boolean, default: false },
  submitMessage: { type: String, default: '' },
  submitSuccess: { type: Boolean, default: false },
})

const emit = defineEmits(['submit'])
</script>

<template>
  <section id="kontak" class="border-b border-charcoal dark:border-gridmajor transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 grid lg:grid-cols-12 gap-10">
      <div class="lg:col-span-5">
        <p class="font-mono-tech text-[11px] uppercase tracking-widest text-construction dark:text-ice mb-3">05 / Kontak</p>
        <h2 class="font-serif text-2xl sm:text-3xl font-semibold text-charcoal dark:text-paper">Mari mulai dari alur kerja Anda</h2>
        <p class="mt-4 text-sm text-charcoal/75 dark:text-paper/75 leading-relaxed max-w-md">Kirim pesan lewat formulir. Data masuk ke Google Sheets kami, lalu tim menghubungi Anda untuk menjadwalkan diskusi .</p>

        <div class="mt-8 space-y-5">
          <div v-if="info.email">
            <p class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/50 dark:text-paper/50 mb-1">Email</p>
            <a :href="'mailto:' + info.email" class="text-sm font-semibold text-construction dark:text-paper hover:underline break-all">{{ info.email }}</a>
          </div>
          <div v-if="info.whatsapp">
            <p class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/50 dark:text-paper/50 mb-1">WhatsApp</p>
            <a :href="'https://wa.me/' + info.whatsapp" target="_blank" rel="noopener noreferrer" class="text-sm font-semibold text-construction dark:text-paper hover:underline">+{{ info.whatsapp }}</a>
          </div>
          <div v-if="info.alamat">
            <p class="font-mono-tech text-[10px] uppercase tracking-wider text-charcoal/50 dark:text-paper/50 mb-1">Alamat</p>
            <p class="text-sm font-semibold text-charcoal dark:text-paper">{{ info.alamat }}</p>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7">
        <form @submit.prevent="emit('submit')" class="border border-charcoal dark:border-gridmajor p-6 sm:p-8 space-y-5">
          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label for="nama" class="block font-mono-tech text-[10px] uppercase tracking-wider text-charcoal dark:text-paper mb-1.5">Nama lengkap *</label>
              <input v-model="form.nama" id="nama" name="nama" type="text" required placeholder="Nama Anda" class="w-full border border-charcoal dark:border-gridmajor bg-paper dark:bg-charcoal px-3.5 py-2.5 text-sm placeholder:text-charcoal/40 focus:border-terracotta" />
            </div>
            <div>
              <label for="email" class="block font-mono-tech text-[10px] uppercase tracking-wider text-charcoal dark:text-paper mb-1.5">Email</label>
              <input v-model="form.email" id="email" name="email" type="email" placeholder="nama@email.com" class="w-full border border-charcoal dark:border-gridmajor bg-paper dark:bg-charcoal px-3.5 py-2.5 text-sm placeholder:text-charcoal/40 focus:border-terracotta" />
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label for="no_wa" class="block font-mono-tech text-[10px] uppercase tracking-wider text-charcoal dark:text-paper mb-1.5">No. WhatsApp</label>
              <input v-model="form.no_wa" id="no_wa" name="no_wa" type="tel" placeholder="0812xxxxxxxx" class="w-full border border-charcoal dark:border-gridmajor bg-paper dark:bg-charcoal px-3.5 py-2.5 text-sm placeholder:text-charcoal/40 focus:border-terracotta" />
            </div>
            <div>
              <label for="subjek" class="block font-mono-tech text-[10px] uppercase tracking-wider text-charcoal dark:text-paper mb-1.5">Subjek</label>
              <input v-model="form.subjek" id="subjek" name="subjek" type="text" placeholder="Contoh: aplikasi kasir" class="w-full border border-charcoal dark:border-gridmajor bg-paper dark:bg-charcoal px-3.5 py-2.5 text-sm placeholder:text-charcoal/40 focus:border-terracotta" />
            </div>
          </div>

          <div>
            <label for="pesan" class="block font-mono-tech text-[10px] uppercase tracking-wider text-charcoal dark:text-paper mb-1.5">Pesan *</label>
            <textarea v-model="form.pesan" id="pesan" name="pesan" rows="4" required placeholder="Ceritakan alur kerja yang ingin dirapikan..." class="w-full border border-charcoal dark:border-gridmajor bg-paper dark:bg-charcoal px-3.5 py-2.5 text-sm placeholder:text-charcoal/40 focus:border-terracotta"></textarea>
          </div>

          <button type="submit" :disabled="submitting" class="w-full py-3.5 px-6 bg-terracotta text-white font-mono-tech text-[11px] uppercase tracking-wider hover:bg-charcoal dark:hover:bg-paper disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-100">
            {{ submitting ? 'Mengirim...' : 'Jadwalkan diskusi sekarang' }}
          </button>

          <p v-if="submitMessage" :class="submitSuccess ? 'text-success' : 'text-[#BA1A1A]'" role="alert" class="font-mono-tech text-[11px] uppercase tracking-wider text-center pt-1 leading-relaxed">
            {{ submitMessage }}
          </p>
        </form>
      </div>
    </div>
  </section>
</template>
