# BuildLab — Proje Raporu Taslağı

> Bu metin, dersin istediği rapor bölümlerine göre hazırlanmış içerik taslağıdır. Öğretim elemanının verdiği resmi Word şablonuna aktarılmalı; öğrenci adı, numarası, gerçek ekran görüntüleri ve kendi geliştirme sürecinde yaşadığı gerçek sorunlarla tamamlanmalıdır. Rapor toplamda 4 sayfayı aşmamalıdır.

## Kapak ve Özet

**Proje adı:** BuildLab — Akıllı PC Sistem Toplama ve Karşılaştırma Platformu  
**Ders:** MBLP213 — Web Programlama  
**Program:** Bilgisayar Programcılığı  
**Hazırlayan:** [Ad Soyad – Öğrenci Numarası]

**Özet:** Bu projenin amacı, bilgisayar toplamak isteyen kullanıcıların donanım bileşenlerini tek bir arayüz üzerinden inceleyebilmesini, seçtikleri ürünleri karşılaştırabilmesini ve temel uyumluluk kontrolleriyle örnek bir sistem taslağı oluşturabilmesini sağlayan çok sayfalı bir web sitesi geliştirmektir. BuildLab; ürün kataloğu, sistem toplama, karşılaştırma, favoriler ve iletişim sayfalarından oluşmaktadır. Projede HTML5, CSS3 ve JavaScript kullanılmış; responsive tasarım, DOM etkileşimleri, form doğrulama ve localStorage özellikleri uygulanmıştır. Ürün ve fiyat verileri proje demosu için örnek olarak hazırlanmıştır.

## 1. Giriş

Bilgisayar toplamak isteyen kullanıcılar işlemci, ekran kartı, anakart, bellek, depolama, güç kaynağı ve kasa gibi bileşenler arasında seçim yaparken teknik özellikleri ve temel uyumluluk ilişkilerini birlikte değerlendirmek zorundadır. BuildLab projesi bu süreci daha anlaşılır hale getirmeyi hedeflemektedir. Hedef kullanıcı kitlesi bilgisayar toplamak isteyen oyuncular ve teknoloji meraklılarıdır.

Sitede ana sayfa, ürün kataloğu, sistem toplayıcı, karşılaştırma, favoriler ve iletişim bölümleri bulunmaktadır. Proje; gerçek alışveriş veya ödeme işlemi yapmaz, eğitim amaçlı örnek ürün verileriyle çalışan bir ön yüz uygulamasıdır.

## 2. Materyal ve Yöntem

Proje Visual Studio Code ortamında HTML5, CSS3 ve JavaScript kullanılarak geliştirilmiştir. Sayfaların ortak navigasyon ve alt bilgi alanları vardır. HTML tarafında `header`, `nav`, `main`, `section` ve `footer` gibi semantik etiketler kullanılmıştır. CSS tarafında tekrar kullanılabilir değişkenler, Flexbox, Grid ve responsive media query kuralları ile masaüstü ve mobil düzen oluşturulmuştur.

Ürün verileri JavaScript dosyasında nesnelerden oluşan bir dizi içinde tutulmuştur. Ürün kataloğunda arama, kategori filtresi ve sıralama işlemleri JavaScript fonksiyonları ile gerçekleştirilmiştir. Favoriler ve karşılaştırma listesi localStorage içinde saklanır. Karşılaştırma alanı seçilen ürünlerin teknik özelliklerini tabloya dönüştürür.

Sistem toplayıcıda yedi bileşen kategorisi için seçim alanları bulunur. Seçilen parçaların fiyatları toplanır ve kullanıcı bütçesiyle karşılaştırılır. Temel uyumluluk kontrolünde işlemci-anakart soketi, RAM-anakart bellek türü, ekran kartı-kasa uzunluğu, güç kaynağı kapasitesi ve anakart-kasa form faktörü kontrol edilir. Bu kontroller örnek veri kümesindeki alanlara dayanır ve üretici onaylı kapsamlı bir uyumluluk motoru değildir.

İletişim formunda ad soyad, e-posta, konu, mesaj ve bilgilendirme onayı JavaScript ile doğrulanır. Hatalı alanlarda kullanıcıya açıklayıcı mesaj gösterilir. Form sunucuya veri göndermez; yalnızca tarayıcıda demo başarı durumu üretir.

**Kullanılan başlıca dosyalar:** `index.html`, `products.html`, `builder.html`, `compare.html`, `favorites.html`, `contact.html`, `css/style.css`, `js/products.js`, `js/main.js`.

**Ekran görüntüleri:** Bu bölüme en az ana sayfa, ürün kataloğu, sistem toplayıcı ve mobil görünümün ekran görüntüleri eklenmelidir. Her görselin altına hangi özelliği gösterdiğini açıklayan kısa bir cümle yazılmalıdır.

## 3. Sonuç ve Değerlendirme

BuildLab ile çok sayfalı, mobil uyumlu ve JavaScript etkileşimleri bulunan bir web sitesi hazırlanmıştır. Ürün arama/filtreleme, favori kaydı, ürün karşılaştırma, sistem toplama, bütçe hesabı, temel uyumluluk uyarıları ve form doğrulaması aynı proje içinde bir araya getirilmiştir.

Proje geliştirilirken örnek donanım verilerinin düzenli tutulması, farklı bileşenler arasındaki kuralların tanımlanması ve mobil ekranda kartların yeniden düzenlenmesi temel çalışma alanları olmuştur. Gelecekte gerçek ve güvenilir bir ürün API'si, daha kapsamlı uyumluluk veritabanı, kullanıcı hesabı ve sunucu taraflı form gönderimi eklenerek proje geliştirilebilir.

**Yapay zekâ desteği ve kaynaklar:** İlk kod/tasarım taslağının hazırlanmasında yapay zekâ desteği kullanılmıştır. Öğrenci tarafından test edilen, anlaşılan ve değiştirilen bölümler bu raporda açıkça belirtilmelidir. Kullanılan özgün SVG görseller proje kapsamında hazırlanmıştır; kullanılan harici yazı tipi bağlantısı README dosyasında belirtilmiştir.
