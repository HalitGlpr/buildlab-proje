# BuildLab — Akıllı PC Sistem Toplama Platformu

BuildLab, bilgisayar toplamak isteyen kullanıcıların donanım bileşenlerini keşfetmesi, örnek ürünleri karşılaştırması ve temel uyumluluk kontrolleriyle bir sistem taslağı oluşturması için hazırlanmış çok sayfalı, responsive bir web programlama projesidir.

> **Önemli:** Katalogdaki ürün adları, teknik özellikler ve fiyatlar eğitim amaçlı örnek verilerdir. Gerçek zamanlı mağaza, stok veya fiyat bilgisi sunulmaz. Uyumluluk kontrolü temel ve sınırlı kurallara dayanır; gerçek bir satın alma öncesinde üretici teknik belgeleri kontrol edilmelidir.

## Canlı site

GitHub Pages yayını yapıldıktan sonra bu alana bağlantı ekleyin:

`https://KULLANICI-ADINIZ.github.io/buildlab/`

## Sayfalar

| Dosya | Amaç |
|---|---|
| `index.html` | Proje tanıtımı, kullanım adımları ve öne çıkan bileşenler |
| `products.html` | Ürün arama, kategori filtreleme ve fiyat sıralama |
| `builder.html` | 7 bileşen kategorisiyle sistem oluşturma, bütçe ve temel uyumluluk kontrolü |
| `compare.html` | En fazla 3 ürünü teknik özellikleriyle karşılaştırma |
| `favorites.html` | Favori ürünleri saklama ve yeniden görüntüleme |
| `contact.html` | Form alanı doğrulama ve demo başarı mesajı |

## Kullanılan teknolojiler

- HTML5: semantik sayfa yapısı ve erişilebilir form alanları.
- CSS3: CSS Grid, Flexbox, değişkenler, media query ve responsive tasarım.
- JavaScript (Vanilla): fonksiyonlar, diziler, nesneler, koşullar, döngüler, DOM manipülasyonu ve olay dinleyicileri.
- `localStorage`: tema, favoriler, karşılaştırma listesi, sistem seçimi ve bütçe tercihini tarayıcıda saklama.
- GitHub Pages: statik sitenin yayınlanması.

## Öne çıkan etkileşimler

1. **Ürün kataloğu:** Ürün adına/markaya göre arama, kategori filtreleme ve fiyata göre sıralama.
2. **Favoriler:** Kalp düğmesiyle ürün ekleme/çıkarma; sayfa yenilendiğinde kayıtların korunması.
3. **Karşılaştırma:** Üç ürüne kadar seçim; özellikleri tablo halinde yan yana gösterme.
4. **Sistem toplayıcı:** İşlemci, ekran kartı, anakart, RAM, depolama, güç kaynağı ve kasa seçimi.
5. **Temel uyumluluk:** İşlemci-anakart soketi, RAM-anakart bellek türü, ekran kartı-kasa uzunluğu, güç kaynağı kapasitesi ve anakart-kasa form faktörü için örnek kontroller.
6. **Bütçe:** Seçilen parçaların toplamını hesaplama ve girilen bütçeyle karşılaştırma.
7. **İletişim formu:** Boş/hatalı alanları kontrol etme, alan bazında uyarı gösterme.
8. **Tema:** Açık/koyu tema tercihini kaydetme.

## Kurulum ve yerelde çalıştırma

1. Bu klasörü bilgisayarına çıkar.
2. Visual Studio Code ile `buildlab` klasörünü aç.
3. `index.html` dosyasını Live Server ile çalıştır veya dosyayı tarayıcıda aç.
4. Tüm sayfaların menü bağlantılarını, formunu ve ürün etkileşimlerini dene.
5. Tarayıcı geliştirici araçlarında Console sekmesini kontrol et.

Harici bir paket veya derleme adımı gerekmez. Google Fonts bağlantısı internet olduğunda özel yazı tipini yükler; bağlantı yoksa sistem yazı tipleri kullanılır.

## GitHub Pages ile yayınlama

1. GitHub'da `buildlab` isimli **Public** bir repository oluştur.
2. Bu klasörün içindeki dosya ve klasörleri repository köküne yükle.
3. GitHub repository → **Settings → Pages** bölümünü aç.
4. **Deploy from a branch** seç; branch olarak `main`, klasör olarak `/ (root)` belirle ve kaydet.
5. GitHub Pages bağlantısı oluştuğunda README'deki canlı site adresini güncelle.
6. Yayınlanan sitede tüm sayfaları ve görselleri tekrar kontrol et.

Terminal ile yükleme yapmak istersen, repository adresini kendininkine göre değiştir:

```bash
git init
git add .
git commit -m "BuildLab ilk proje sürümü"
git branch -M main
git remote add origin https://github.com/KULLANICI-ADINIZ/buildlab.git
git push -u origin main
```

Sonraki güncellemeler:

```bash
git add .
git commit -m "Ürün filtreleme ve mobil düzen güncellendi"
git push
```

## Proje klasör yapısı

```text
buildlab/
├── index.html
├── products.html
├── builder.html
├── compare.html
├── favorites.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   ├── products.js
│   └── main.js
├── images/
│   ├── favicon.svg
│   ├── cpu.svg
│   ├── gpu.svg
│   ├── motherboard.svg
│   ├── ram.svg
│   ├── storage.svg
│   ├── psu.svg
│   └── case.svg
└── docs/
    ├── proje-raporu-taslagi.md
    └── sunum-notlari.md
```

## Erişilebilirlik ve test notları

- Görsellerde açıklayıcı `alt` metinleri kullanılmıştır.
- Menü, düğme ve form alanlarında erişilebilir etiketler bulunur.
- Mobil görünüm için birden fazla media query tanımlanmıştır.
- Form sonuçları `aria-live`/`role="status"` ile duyurulur.
- Azaltılmış hareket tercihi için `prefers-reduced-motion` kuralı eklenmiştir.
- Teslimden önce gerçek cihaz/Chrome mobil görünüm testi ve Console kontrolü yapılmalıdır.

## Akademik şeffaflık

Bu proje taslağının ilk kod ve tasarım üretiminde yapay zekâ desteği kullanılmıştır. Öğrenci; kodu kendi bilgisayarında çalıştırmalı, test etmeli, kullandığı kod bölümlerini anlamalı, gerekli kişisel düzenlemeleri yapmalı ve dersin akademik etik kuralları doğrultusunda yapay zekâ desteğini raporda belirtmelidir. Örnek ürün ve fiyat verileri gerçek ticari veri değildir.

## Eklenen Gelişmiş Özellikler (v2)

- **Canlı Döviz Kuru API'si (`fetch`):** Frankfurter API üzerinden anlık `EUR/TRY/USD` kurlarını çeker; üst menüdeki açılır kur panelinde (popover) canlı `1 $` ve `1 €` kurlarını, manuel yenileme düğmesini ve `TL / USD / EUR` para birimi çeviricisini sunar. İnternet kesilirse tarayıcıdaki son kayıtlı kur (`localStorage`) veya tahmini kur ile uyarı vererek çalışmaya devam eder.
- **Ürün Detay Modalı:** Kartlara veya "İncele" düğmesine tıklandığında ürünün tüm teknik özelliklerini gösteren erişilebilir pencere açılır (`ESC` tuşu ile kapatılabilir).
- **Gerçek "Sisteme Ekle" Akışı:** Katalog, ana sayfa ve favorilerdeki "+ Sisteme ekle" düğmeleri ürünü doğrudan `localStorage` üzerinden sistem toplayıcıdaki ilgili yuvaya kaydeder ve üst menüdeki `0/7` sayacını günceller.
- **Hazır Sistem Şablonları ve Watt Ölçer:** `builder.html` sayfasında tek tıkla yüklenebilen 3 uyumlu hazır sistem şablonu, canlı tahmini Watt tüketim göstergesi ve sistem performans profili eklendi.
- **Akıllı Karşılaştırma & İletişim Geçmişi:** Karşılaştırma tablosunda en avantajlı fiyat otomatik vurgulanır, farklı kategori seçildiğinde kullanıcı bilgilendirilir. İletişim formundan gönderilen demo mesajlar `localStorage` geçmişinde listelenip silinebilir.
