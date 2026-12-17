<script setup>
import { onMounted } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import LoadingSkeleton from './components/LoadingSkeleton.vue'
import AboutSection from './components/AboutSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import PortfolioSection from './components/PortfolioSection.vue'
import TeamSection from './components/TeamSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import { useCompanyData } from './composables/useCompanyData.js'
import { useContactForm } from './composables/useContactForm.js'

const { loading, isUsingFallback, info, layanan, portofolio, load } = useCompanyData()
const { form, submitting, submitMessage, submitSuccess, submit } = useContactForm(isUsingFallback)

onMounted(load)
</script>

<template>
  <div>
    <SiteHeader :info="info" />
    <HeroSection :info="info" :is-using-fallback="isUsingFallback" />

    <LoadingSkeleton v-if="loading" />

    <main v-else>
      <AboutSection
        :info="info"
        :layanan-count="layanan.length"
        :portofolio-count="portofolio.length"
        :is-using-fallback="isUsingFallback"
      />
      <ServicesSection :layanan="layanan" />
      <PortfolioSection :portofolio="portofolio" />
      <TeamSection />
      <ContactSection
        :info="info"
        :form="form"
        :submitting="submitting"
        :submit-message="submitMessage"
        :submit-success="submitSuccess"
        @submit="submit"
      />
    </main>

    <SiteFooter :info="info" />

    <noscript>
      <div class="max-w-3xl mx-auto p-8 text-center">
        <p class="font-semibold">Halaman ini memerlukan JavaScript untuk memuat data dari Google Sheets.</p>
        <p class="mt-2 text-sm">Aktifkan JavaScript di peramban Anda, lalu muat ulang halaman.</p>
      </div>
    </noscript>
  </div>
</template>
