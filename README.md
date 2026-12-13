# Harcama Takibi

Günlük harcamalarını kategorilere göre kaydedip toplamını, kategori dökümünü ve aylık bütçe durumunu takip edebildiğin bir web uygulaması.

![Uygulama ekran görüntüsü](screenshots/harcamatakip.png)

**Canlı link:** [Netlify/Vercel linki]

## Özellikler

- Açıklama, tutar, kategori ve tarih ile harcama ekleme
- Boş açıklama ve geçersiz tutar için doğrulama
- Renkli kategori rozetleriyle harcama tablosu
- Kategoriye göre filtreleme
- Harcama silme
- Toplam tutar, kayıt sayısı ve kategoriye göre dağılım özeti
- Aylık bütçe limiti: ilerleme çubuğu ve limit aşıldığında uyarı
- Veriler tarayıcının LocalStorage alanında saklanır, sayfa yenilense de kaybolmaz

## Kullanılan Teknolojiler

- React (Vite ile)
- Tailwind CSS
- JavaScript
- LocalStorage
- Netlify / Vercel (yayınlama)

## Kurulum

Bilgisayarında Node.js (20.19+ veya 22.12+) kurulu olmalı.

```bash
git clone https://github.com/bilalclb/harcama-takip.git
cd harcama-takip
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini aç.

## Proje Yapısı

```
src/
├── App.jsx                  # Ana bileşen, LocalStorage, filtre ve hesaplamalar
├── index.css                # Tailwind ve proje renk paleti
├── utils.js                 # Kategori renkleri, para ve tarih biçimlendirme
└── components/
    ├── SummaryCard.jsx      # Toplam, kategori dökümü ve aylık limit
    ├── ExpenseForm.jsx      # Harcama ekleme formu
    └── ExpenseList.jsx      # Filtre düğmeleri ve harcama tablosu
```

## Yapay Zekayı Nasıl Kullandım

Geliştirme boyunca yapay zeka asistanı olarak **Claude**'u kullandım.

- **Fikir ve plan:** Belgedeki örnek fikirler arasından harcama takibini seçtim. Ekranları, bileşenleri ve veri modelini (`id, açıklama, tutar, kategori, tarih`) Claude ile birlikte planladım.
- **Kurulum:** Vite ile React projesinin oluşturulmasını ve Tailwind CSS kurulumunu Claude'un adım adım rehberliğiyle yaptım. Kurulum adımları Tailwind'in güncel resmi dokümanıyla karşılaştırılarak verildi.
- **Hata ayıklama:** Paketleri yanlış klasöre kurduğumu fark edip Claude ile temizleyip doğru klasöre yeniden kurdum.
- **Kod üretimi:** Bileşenlerin taslağını Claude yazdı. Ben çalıştırıp test ettim (ekleme, doğrulama, sayfa yenilenince verinin kalması, silme, filtre, limit) ve kodun ne yaptığını anlamaya çalıştım.
- **Tasarım:** Kemik beyazı ve bordo renk paletini ve görsel detayları Claude ile birlikte belirledim. Renkler tek bir dosyada (`index.css`) tanımlı.
- **Geliştirme:** İlk sürümden sonra kategori filtresi, kategori dökümü ve aylık limit özelliklerini Claude ile ekledim.
- **Dokümantasyon:** README taslağını Claude ile hazırladım.

[Burayı kendi deneyiminle genişlet: hangi istemleri yazdın, Claude'un önerdiği bir şeyi nerede değiştirdin ya da hangi hatayla karşılaştın?]

## Geliştirme Fikirleri

- Harcama düzenleme
- Aylara göre geçmiş görünümü
- Kategori dağılımı için grafik