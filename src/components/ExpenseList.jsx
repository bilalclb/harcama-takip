import { KATEGORILER, paraFormatla, tarihFormatla } from '../utils'

// Filtre düğmeleri: "Tümü" + tüm kategoriler
const FILTRELER = ['Tümü', ...Object.keys(KATEGORILER)]

function ExpenseList({ harcamalar, filtre, onFiltre, onSil }) {
  return (
    <div className="space-y-3">
      {/* Kategori filtresi */}
      <div className="flex flex-wrap gap-2">
        {FILTRELER.map((f) => (
          <button
            key={f}
            onClick={() => onFiltre(f)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors duration-200 ${
              filtre === f
                ? 'border-bordo bg-bordo text-white'
                : 'border-stone-300 bg-kart text-stone-600 hover:bg-kemik-koyu'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {harcamalar.length === 0 ? (
        <div className="rounded-2xl bg-kart p-6 text-center text-stone-500 shadow">
          {filtre === 'Tümü'
            ? 'Henüz harcama eklenmedi.'
            : `${filtre} kategorisinde harcama yok.`}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl bg-kart shadow">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-kemik text-stone-600">
              <tr>
                <th className="px-4 py-3">Tarih</th>
                <th className="px-4 py-3">Açıklama</th>
                <th className="px-4 py-3">Kategori</th>
                <th className="px-4 py-3 text-right">Tutar</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {harcamalar.map((h) => (
                <tr
                  key={h.id}
                  className="border-b transition-colors duration-200 last:border-0 hover:bg-kemik/60"
                >
                  <td className="px-4 py-3 whitespace-nowrap">
                    {tarihFormatla(h.tarih)}
                  </td>
                  <td className="px-4 py-3">{h.aciklama}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${KATEGORILER[h.kategori]}`}
                    >
                      {h.kategori}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium whitespace-nowrap">
                    {paraFormatla(h.tutar)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => onSil(h.id)}
                      className="text-bordo transition-colors hover:text-bordo-koyu hover:underline"
                    >
                      Sil
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default ExpenseList