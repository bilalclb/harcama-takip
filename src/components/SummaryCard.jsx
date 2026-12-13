import { paraFormatla } from '../utils'

function SummaryCard({ toplam, adet, buAy, limit, onLimit, kategoriToplam }) {
  // Kategorileri tutara göre büyükten küçüğe sırala
  const kategoriler = Object.entries(kategoriToplam).sort((a, b) => b[1] - a[1])

  const limitVar = limit > 0
  const asildi = limitVar && buAy > limit
  const oran = limitVar ? Math.min((buAy / limit) * 100, 100) : 0

  return (
    <div className="rounded-2xl bg-bordo p-6 text-white shadow">
      <p className="text-sm opacity-90">Toplam Harcama</p>
      <p className="mt-1 font-baslik text-4xl font-bold">{paraFormatla(toplam)}</p>
      <p className="mt-2 text-sm opacity-90">{adet} harcama kaydı</p>

      {/* Kategoriye göre dağılım */}
      {kategoriler.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {kategoriler.map(([kategori, tutar]) => (
            <span
              key={kategori}
              className="rounded-full bg-white/15 px-3 py-1 text-xs"
            >
              {kategori}: {paraFormatla(tutar)}
            </span>
          ))}
        </div>
      )}

      {/* Aylık limit */}
      <div className="mt-5 border-t border-white/25 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="limit" className="text-sm">
            Aylık limit (₺)
          </label>
          <input
            id="limit"
            type="number"
            min="0"
            step="100"
            value={limit || ''}
            onChange={(e) => onLimit(Number(e.target.value))}
            placeholder="Limit yok"
            className="w-40 rounded-lg bg-white/15 px-3 py-1.5 text-sm text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/60"
          />
        </div>

        {limitVar && (
          <>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/25">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  asildi ? 'bg-amber-300' : 'bg-white'
                }`}
                style={{ width: `${oran}%` }}
              />
            </div>
            <p className="mt-2 text-sm">
              Bu ay: {paraFormatla(buAy)} / {paraFormatla(limit)}
            </p>
            <p
              className={`text-sm font-semibold ${
                asildi ? 'text-amber-200' : 'opacity-90'
              }`}
            >
              {asildi
                ? `Uyarı: Aylık limiti ${paraFormatla(buAy - limit)} aştınız.`
                : `Bu ay ${paraFormatla(limit - buAy)} harcama hakkınız kaldı.`}
            </p>
          </>
        )}
      </div>
    </div>
  )
}

export default SummaryCard