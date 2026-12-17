import { reactive, ref } from 'vue'

const API_URL = import.meta.env.VITE_API_URL || ''

export function useContactForm(isUsingFallback) {
  const form = reactive({
    nama: '',
    email: '',
    no_wa: '',
    subjek: '',
    pesan: '',
  })
  const submitting = ref(false)
  const submitMessage = ref('')
  const submitSuccess = ref(false)

  function resetForm() {
    form.nama = ''
    form.email = ''
    form.no_wa = ''
    form.subjek = ''
    form.pesan = ''
  }

  async function submit() {
    if (!form.email && !form.no_wa) {
      submitSuccess.value = false
      submitMessage.value = 'Mohon isi minimal Email atau No. WhatsApp.'
      return
    }

    if (isUsingFallback.value) {
      submitSuccess.value = true
      submitMessage.value =
        'Mode pratinjau: pesan disimulasikan terkirim. Isi VITE_API_URL agar masuk ke tab Pesan di Google Sheets.'
      resetForm()
      return
    }

    submitting.value = true
    submitMessage.value = ''

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(form),
      })
      const json = await res.json()
      submitSuccess.value = Boolean(json.success)
      submitMessage.value = json.message || 'Pesan diproses.'
      if (json.success) {
        resetForm()
      }
    } catch (err) {
      submitSuccess.value = false
      submitMessage.value = 'Terjadi kesalahan jaringan. Silakan coba lagi.'
    } finally {
      submitting.value = false
    }
  }

  return { form, submitting, submitMessage, submitSuccess, submit }
}
