# Harcama Takibi

Günlük harcamalarını kategorilere göre kaydedip toplamını, kategori dökümünü ve aylık bütçe durumunu takip edebildiğin bir web uygulaması.

![Uygulama ekran görüntüsü](screenshots/harcamatakip.png)

**Canlı link:** https://bilalclb-harcama-takip.netlify.app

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

Geliştirme boyunca yapay zeka asistanı olarak **Claude**'u kullandım. Projenin yönünü, kapsamını ve kararlarını ben belirledim, kod taslaklarının büyük kısmını Claude üretti.

- **Fikir ve plan:** Belgedeki örnek fikirler arasından harcama takibini seçtim. Ekranları, bileşenleri ve veri modelini (`id, açıklama, tutar, kategori, tarih`) Claude ile birlikte planlayıp planı ben onayladım.
- **Kurulum:** Vite ile React projesini ve Tailwind CSS'i kurdum. Kurulum adımları Claude'un rehberliğinde ve Tailwind'in güncel resmi dokümanına göre ilerledi.
- **Hata ayıklama:** Paketleri yanlış klasöre kurduğumu fark edip yanlış kurulan dosyaları temizledim, paketleri doğru klasöre yeniden kurdum. Git adresini eklerken de komutları tek tek kontrol edip projenin doğru depoya gittiğini doğruladım.
- **Kod üretimi ve inceleme:** Bileşenlerin taslağını Claude yazdı. Kodu satır satır inceledim ve her dosyanın ne yaptığını, verilerin bileşenler arasında nasıl aktığını ve LocalStorage ile nasıl saklandığını tam olarak anladım. Çalıştırıp ekleme, doğrulama, silme, filtre, limit ve sayfa yenilendikten sonra verinin kalması gibi senaryoları kendim test ettim.
- **Tasarım:** Kemik beyazı ve bordo renk paletini ben seçtim, bordonun aşırı koyu olmamasını istedim. Renkler tek bir dosyada (`index.css`) tanımlı olduğu için tek yerden değiştirilebiliyor.
- **Geliştirme:** İlk sürümden sonra kategori filtresi, kategori dökümü ve aylık bütçe limiti özelliklerini ekletmeye ben karar verdim.
- **Yayınlama:** Projeyi GitHub'a ben yükledim ve Netlify ile ben yayınladım.
- **Dokümantasyon:** README taslağını Claude ile hazırladım, içeriği kendi çalışmama göre düzenledim.

[Burayı kendi deneyiminle genişlet: hangi istemleri yazdın, Claude'un önerdiği bir şeyi nerede değiştirdin ya da hangi hatayla karşılaştın?]

## Geliştirme Fikirleri

- Harcama düzenleme
- Aylara göre geçmiş görünümü
- Kategori dağılımı için grafik