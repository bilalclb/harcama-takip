import { useState, useEffect } from 'react'
import SummaryCard from './components/SummaryCard'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'

const STORAGE_KEY = 'harcamalar'
const LIMIT_KEY = 'aylikLimit'

// LocalStorage'dan değer oku, okunamazsa varsayılanı ver
function oku(anahtar, varsayilan) {
  try {
    const kayitli = localStorage.getItem(anahtar)
    return kayitli ? JSON.parse(kayitli) : varsayilan
  } catch {
    return varsayilan
  }
}

// LocalStorage'a değer yaz
function yaz(anahtar, deger) {
  try {
    localStorage.setItem(anahtar, JSON.stringify(deger))
  } catch {
    // Kaydedilemezse uygulama yine de çalışmaya devam eder
  }
}

function App() {
  const [harcamalar, setHarcamalar] = useState(() => {
    const kayitli = oku(STORAGE_KEY, [])
    return Array.isArray(kayitli) ? kayitli : []
  })
  const [limit, setLimit] = useState(() => Number(oku(LIMIT_KEY, 0)) || 0)
  const [filtre, setFiltre] = useState('Tümü')

  // Liste ve limit her değiştiğinde LocalStorage'a kaydet
  useEffect(() => {
    yaz(STORAGE_KEY, harcamalar)
  }, [harcamalar])

  useEffect(() => {
    yaz(LIMIT_KEY, limit)
  }, [limit])

  // Yeni harcamayı listenin başına ekle
  function harcamaEkle(yeni) {
    setHarcamalar([{ id: Date.now(), ...yeni }, ...harcamalar])
  }

  // Verilen id'li harcamayı listeden çıkar
  function harcamaSil(id) {
    setHarcamalar(harcamalar.filter((h) => h.id !== id))
  }

  // Aylık limit: negatif ya da geçersiz değerleri 0 (limit yok) say
  function limitDegistir(deger) {
    setLimit(Number.isFinite(deger) && deger > 0 ? deger : 0)
  }

  // Tüm harcamaların toplamı
  const toplam = harcamalar.reduce((t, h) => t + h.tutar, 0)

  // Bu ayın harcamaları (tarih YYYY-MM-DD biçiminde, ilk 7 karakter yıl-ay)
  const buAyAnahtari = new Date().toLocaleDateString('sv-SE').slice(0, 7)
  const buAy = harcamalar
    .filter((h) => h.tarih.startsWith(buAyAnahtari))
    .reduce((t, h) => t + h.tutar, 0)

  // Kategoriye göre toplamlar: { Market: 2400, Fatura: 1100, ... }
  const kategoriToplam = {}
  for (const h of harcamalar) {
    kategoriToplam[h.kategori] = (kategoriToplam[h.kategori] || 0) + h.tutar
  }

  // Seçili filtreye göre gösterilecek harcamalar
  const gosterilen =
    filtre === 'Tümü'
      ? harcamalar
      : harcamalar.filter((h) => h.kategori === filtre)

  return (
    <div className="min-h-screen bg-kemik">
      <div className="mx-auto max-w-3xl space-y-6 p-6">
        <h1 className="font-baslik text-4xl font-bold text-bordo">
          Harcama Takibi
        </h1>
        <SummaryCard
          toplam={toplam}
          adet={harcamalar.length}
          buAy={buAy}
          limit={limit}
          onLimit={limitDegistir}
          kategoriToplam={kategoriToplam}
        />
        <ExpenseForm onEkle={harcamaEkle} />
        <ExpenseList
          harcamalar={gosterilen}
          filtre={filtre}
          onFiltre={setFiltre}
          onSil={harcamaSil}
        />
      </div>
    </div>
  )
}

export default App