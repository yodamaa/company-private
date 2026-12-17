import { ref } from 'vue'
import { FALLBACK_DATA } from '../data/fallback.js'

const API_URL = import.meta.env.VITE_API_URL || ''

export function useCompanyData() {
  const loading = ref(true)
  const isUsingFallback = ref(false)
  const info = ref({})
  const layanan = ref([])
  const portofolio = ref([])

  function applyFallback() {
    info.value = FALLBACK_DATA.info
    layanan.value = FALLBACK_DATA.layanan
    portofolio.value = FALLBACK_DATA.portofolio
    isUsingFallback.value = true
  }

  async function load() {
    loading.value = true

    if (!API_URL || !API_URL.startsWith('http')) {
      applyFallback()
      loading.value = false
      return
    }

    try {
      const res = await fetch(`${API_URL}?action=all`)
      const json = await res.json()
      if (json.success && json.data) {
        info.value = json.data.info || {}
        layanan.value = json.data.layanan || []
        portofolio.value = json.data.portofolio || []
        if (info.value.nama_perusahaan) {
          document.title = info.value.nama_perusahaan
        }
      } else {
        throw new Error(json.message || 'Gagal memuat data')
      }
    } catch (err) {
      console.error(err)
      applyFallback()
    } finally {
      loading.value = false
    }
  }

  return { loading, isUsingFallback, info, layanan, portofolio, load }
}
