# BuildLab — Akıllı PC Sistem Toplama Platformu

BuildLab, bilgisayar toplamak isteyen kullanıcıların donanım bileşenlerini tek bir arayüzde keşfetmesi, teknik özelliklerini karşılaştırması ve temel uyumluluk kontrolleriyle örnek bir sistem taslağı oluşturması için hazırlanmış çok sayfalı ve mobil uyumlu bir web uygulamasıdır.

> **Not:** Katalogdaki ürün adları, teknik özellikler ve fiyatlar eğitim amaçlı örnek verilerdir; gerçek mağaza, stok veya satış işlemi yapılmaz.

## Canlı Site

- **GitHub Pages:** [https://halitglpr.github.io/buildlab-proje/](https://halitglpr.github.io/buildlab-proje/)

## Sayfalar

| Dosya | Amaç |
| --- | --- |
| `index.html` | Proje tanıtımı, CSS ile çizilmiş PC kasası görseli, kullanım adımları ve öne çıkan bileşenler |
| `products.html` | 21 parçalık donanım kataloğu; kategori hapları, anlık arama (`/` kısayolu), sıralama, detay modalı ve tek tıkla sisteme ekleme |
| `builder.html` | 7 bileşen kategorisiyle sistem oluşturma, 3 hazır sistem şablonu, canlı bütçe/Watt hesabı ve 5 kurallı uyumluluk kontrolü |
| `compare.html` | En fazla 3 ürünü teknik özellik tablosunda yan yana karşılaştırma ve en uygun fiyat vurgusu |
| `favorites.html` | `localStorage` ile kaydedilen favori bileşenleri görüntüleme, çıkarma ve sisteme ekleme |
| `contact.html` | JavaScript ile alan bazlı doğrulamalı demo iletişim formu ve tarayıcıda saklanan mesaj geçmişi |

## Kullanılan Teknolojiler

- **HTML5:** Semantik sayfa yapısı (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) ve erişilebilir ARIA öznitelikleri.
- **CSS3:** CSS değişkenleri ile koyu/açık tema (*Obsidian Slate & Signal Copper*), Flexbox, CSS Grid ve 1000 px / 800 px / 540 px kırılımlı responsive `@media` sorguları.
- **JavaScript (Vanilla ES6+):** Dizi/nesne veri modeli, dinamik DOM üretimi, olay yönetimi, form doğrulama ve uyumluluk kontrol motoru.
- **Açık API (`fetch`):** Frankfurter API üzerinden canlı `EUR/TRY/USD` döviz kuru çekimi, çapraz kur hesabı ve açılır kur paneli (popover).
- **`localStorage`:** Tema tercihi, favoriler, karşılaştırma listesi, sistem seçimi, bütçe, para birimi, çevrimdışı kur önbelleği ve iletişim geçmişi.

## Öne Çıkan Özellikler

1. **Canlı Döviz Kuru ve Para Birimi Çevirici:** Üst menüdeki açılır kur panelinden `₺ TL`, `$ USD` ve `€ EUR` arasında anlık geçiş yapılır; internet kesildiğinde tarayıcıdaki son kayıtlı kur ile çalışmaya devam eder.
2. **Ürün Kataloğu ve Detay Modalı:** Kartlara veya **İncele** düğmesine tıklandığında ürünün tüm teknik özelliklerini gösteren pencere açılır (`ESC` tuşu ile kapatılabilir).
3. **Sistem Toplayıcı, Hazır Şablonlar ve Watt Ölçer:** 3 hazır sistem şablonu tek tıkla yüklenebilir; seçilen parçalara göre soket, DDR bellek tipi, GPU uzunluğu, kasa form faktörü ve tahmini Watt/PSU kapasitesi otomatik denetlenir.
4. **Karşılaştırma ve Favoriler:** Ürünler 3 adede kadar yan yana teknik tabloda kıyaslanır, en avantajlı fiyat vurgulanır ve favoriler sayfa yenilense de korunur.
5. **Doğrulamalı İletişim Formu:** Boş veya hatalı alanlarda anlık uyarı verilir; geçerli demo mesajları tarayıcı geçmişinde listelenip silinebilir.

## Ekran Görüntüleri

| Masaüstü Görünümü | Mobil Görünümü |
| --- | --- |
| ![Ana Sayfa Masaüstü](images/anasayfa1.jpg) | ![Ana Sayfa Mobil](images/mobile.jpeg) |
| ![Sistem Toplayıcı Masaüstü](images/sistem.jpg) | ![Ürün Kataloğu Mobil](images/mobile2.jpeg) |



## Proje Klasör Yapısı

```text
buildlab-proje/
├── index.html
├── products.html
├── builder.html
├── compare.html
├── favorites.html
├── contact.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── products.js
│   └── main.js
└── images/
    ├── favicon.svg
    └── (21 adet donanım ürün fotoğrafı - .jpg)
