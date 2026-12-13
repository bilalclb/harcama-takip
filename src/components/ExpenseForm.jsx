import { useState } from 'react'
import { KATEGORILER } from '../utils'

// Bugünün tarihini yerel saate göre YYYY-MM-DD olarak verir
function bugun() {
  return new Date().toLocaleDateString('sv-SE')
}

const inputClass =
  'w-full rounded-lg border border-stone-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-bordo'

function ExpenseForm({ onEkle }) {
  const [aciklama, setAciklama] = useState('')
  const [tutar, setTutar] = useState('')
  const [kategori, setKategori] = useState('Market')
  const [tarih, setTarih] = useState(bugun())
  const [hata, setHata] = useState('')

  function handleSubmit(e) {
    e.preventDefault() // sayfanın yenilenmesini engelle
    const tutarSayi = Number(tutar)

    if (aciklama.trim() === '') {
      setHata('Lütfen bir açıklama girin.')
      return
    }
    if (!tutar || Number.isNaN(tutarSayi) || tutarSayi <= 0) {
      setHata("Tutar 0'dan büyük olmalı.")
      return
    }

    onEkle({ aciklama: aciklama.trim(), tutar: tutarSayi, kategori, tarih })

    // Formu temizle
    setAciklama('')
    setTutar('')
    setHata('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-2xl bg-kart p-6 shadow sm:grid-cols-2"
    >
      <h2 className="font-baslik text-xl font-semibold sm:col-span-2">
        Yeni Harcama
      </h2>

      <div className="sm:col-span-2">
        <label className="mb-1 block text-sm text-stone-600">Açıklama</label>
        <input
          className={inputClass}
          value={aciklama}
          onChange={(e) => setAciklama(e.target.value)}
          placeholder="Örn. Haftalık market alışverişi"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm text-stone-600">Tutar (₺)</label>
        <input
          type="number"
          step="0.01"
          min="0"
          className={inputClass}
          value={tutar}
          onChange={(e) => setTutar(e.target.value)}
          placeholder="0,00"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm text-stone-600">Kategori</label>
        <select
          className={inputClass}
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
        >
          {Object.keys(KATEGORILER).map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm text-stone-600">Tarih</label>
        <input
          type="date"
          required
          className={inputClass}
          value={tarih}
          onChange={(e) => setTarih(e.target.value)}
        />
      </div>

      <div className="flex items-end">
        <button
          type="submit"
          className="w-full rounded-lg bg-bordo px-4 py-2 font-semibold text-white transition-colors duration-200 hover:bg-bordo-koyu"
        >
          Ekle
        </button>
      </div>

      {hata && <p className="text-sm text-bordo sm:col-span-2">{hata}</p>}
    </form>
  )
}

export default ExpenseForm