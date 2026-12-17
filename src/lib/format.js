export function formatRupiah(nilai) {
  const angka = Number(String(nilai || 0).replace(/[^0-9-]/g, '')) || 0
  return 'Rp' + angka.toLocaleString('id-ID')
}
