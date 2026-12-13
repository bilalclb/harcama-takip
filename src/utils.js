// Kategoriler ve her birinin rozet renkleri (Tailwind sınıfları)
export const KATEGORILER = {
  Market: 'bg-green-100 text-green-800',
  'Ulaşım': 'bg-blue-100 text-blue-800',
  Fatura: 'bg-amber-100 text-amber-800',
  'Eğlence': 'bg-purple-100 text-purple-800',
  'Diğer': 'bg-stone-200 text-stone-800',
}

// 1250 -> ₺1.250,00
export function paraFormatla(sayi) {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
  }).format(sayi)
}

// 2026-12-13 -> 13.12.2026
export function tarihFormatla(tarih) {
  return tarih.split('-').reverse().join('.')
}