# BuildLab — 5 Dakikalık Sunum Notları

## 0:00–0:40 | Projenin amacı

“BuildLab, bilgisayar toplamak isteyen kişilerin parçaları daha düzenli inceleyip örnek sistem oluşturabilmesi için hazırladığım çok sayfalı web sitesidir. Hedef kitlem bilgisayar toplamak isteyen oyuncular ve teknoloji meraklılarıdır. Site gerçek satış yapmaz; örnek ürün verileriyle çalışan eğitim amaçlı bir projedir.”

## 0:40–1:20 | Sayfa yapısı ve tasarım

Ana sayfada projenin amacı ve kullanım adımları bulunur. Ürünler, Sistem Topla, Karşılaştır, Favoriler ve İletişim sayfaları ortak menü ve alt bilgi kullanır. Mobil düzen CSS Grid, Flexbox ve media query kurallarıyla sağlanmıştır. Koyu/açık tema tercihi de eklenmiştir.

## 1:20–2:10 | Ürün kataloğu

Ürünler sayfasında arama kutusuyla ürün adı veya marka aranabilir. Kategoriye göre filtreleme ve fiyata göre sıralama yapılabilir. Her ürün kartından favorilere ekleme ve karşılaştırma listesine gönderme işlemi yapılır.

## 2:10–3:20 | Sistem toplayıcı

Sistem Topla sayfasında yedi kategori için parça seçilir. JavaScript seçilen ürünleri bulur, fiyatları toplar ve kullanıcının belirlediği bütçeyle karşılaştırır. İşlemci ve anakart soketi, RAM türü, ekran kartı uzunluğu, kasa alanı ve güç kaynağı için temel kontroller çalışır. Hatalı seçimlerde uyarı mesajı gösterilir.

## 3:20–4:10 | Karşılaştırma, favoriler ve form

Karşılaştırma sayfası en fazla üç ürünü teknik özellik tablosunda gösterir. Favoriler sayfası kaydedilen ürünleri listeler. İletişim formu boş veya hatalı alanlarda kullanıcıya mesaj verir. Bu form demo amaçlıdır; sunucuya veri göndermez.

## 4:10–5:00 | Kod ve sonuç

Ürünler `products.js` içinde nesne dizisi olarak tutulur. `main.js` dosyasında fonksiyonlar ve DOM olayları ile sayfa davranışları yönetilir. Kullanıcı tercihleri localStorage ile tarayıcıda korunur. Proje HTML5, CSS3 ve vanilla JavaScript ile hazırlanmıştır. Sonraki geliştirme adımı gerçek ürün API'si ve daha kapsamlı uyumluluk verisi eklemek olabilir.

## Sunum öncesi prova

- [ ] GitHub Pages bağlantısını açıp tüm sayfaları kontrol et.
- [ ] Ürün arama, kategori ve fiyat sıralamasını göster.
- [ ] Favori ekleyip sayfayı yenile; kaydın kaldığını göster.
- [ ] İki ürünü karşılaştırmaya ekle.
- [ ] Sistem toplayıcıda uyumlu ve uyumsuz örnekleri göster.
- [ ] Bütçeyi değiştirip toplam durumunun güncellendiğini göster.
- [ ] Formu önce boş göndererek uyarıları, sonra doğru bilgilerle demo başarısını göster.
- [ ] VS Code'da `products.js` içindeki ürün dizisini ve `main.js` içindeki ilgili fonksiyonları açıklamaya hazır ol.
