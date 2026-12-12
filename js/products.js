/* ==========================================================================
   BuildLab — Örnek Ürün Kataloğu ve Hazır Sistem Şablonları (js/products.js)
   Not: Fiyatlar ve teknik veriler eğitim amaçlı örnek verilerdir.
   ========================================================================== */

const PRODUCTS = [
  // İşlemciler (CPU)
  {
    id: 'cpu-ryzen-7-7800x3d',
    name: 'Ryzen 7 7800X3D',
    brand: 'AMD',
    category: 'cpu',
    categoryLabel: 'İşlemci',
    price: 14999,
    image: 'images/7800X3D.jpg',
    badge: 'OYUNCU FAVORİSİ',
    short: 'Oyun odaklı güçlü işlemci',
    specs: {
      socket: 'AM5',
      cores: '8 çekirdek / 16 izlek',
      frequency: '4.2 – 5.0 GHz',
      cache: '96 MB L3',
      tdp: '120 W'
    },
    power: 120
  },
  {
    id: 'cpu-ryzen-5-7600',
    name: 'Ryzen 5 7600',
    brand: 'AMD',
    category: 'cpu',
    categoryLabel: 'İşlemci',
    price: 7999,
    image: 'images/7600.jpg',
    badge: 'F/P SEÇİMİ',
    short: 'Dengeli oyun ve günlük kullanım',
    specs: {
      socket: 'AM5',
      cores: '6 çekirdek / 12 izlek',
      frequency: '3.8 – 5.1 GHz',
      cache: '38 MB',
      tdp: '65 W'
    },
    power: 65
  },
  {
    id: 'cpu-core-i5-14600k',
    name: 'Core i5-14600K',
    brand: 'Intel',
    category: 'cpu',
    categoryLabel: 'İşlemci',
    price: 11999,
    image: 'images/14600k.jpg',
    badge: 'ÜRETKENLİK',
    short: 'Üretkenlik ve oyun performansı',
    specs: {
      socket: 'LGA1700',
      cores: '14 çekirdek / 20 izlek',
      frequency: '3.5 – 5.3 GHz',
      cache: '24 MB',
      tdp: '125 W'
    },
    power: 125
  },

  // Ekran Kartları (GPU)
  {
    id: 'gpu-rtx-5070',
    name: 'GeForce RTX 5070 12GB',
    brand: 'NVIDIA',
    category: 'gpu',
    categoryLabel: 'Ekran kartı',
    price: 28999,
    image: 'images/5070.jpg',
    badge: 'YENİ NESİL',
    short: '1440p oyun için güçlü seçenek',
    specs: {
      memory: '12 GB GDDR7',
      interface: 'PCIe 5.0',
      boost: '2.5 GHz',
      power: '250 W',
      length: '300 mm'
    },
    power: 250,
    length: 300
  },
  {
    id: 'gpu-rx-7800xt',
    name: 'Radeon RX 7800 XT 16GB',
    brand: 'AMD',
    category: 'gpu',
    categoryLabel: 'Ekran kartı',
    price: 25999,
    image: 'images/7800xt.jpg',
    badge: '16 GB VRAM',
    short: 'Yüksek bellek kapasitesi',
    specs: {
      memory: '16 GB GDDR6',
      interface: 'PCIe 4.0',
      boost: '2.4 GHz',
      power: '263 W',
      length: '320 mm'
    },
    power: 263,
    length: 320
  },
  {
    id: 'gpu-rtx-4060',
    name: 'GeForce RTX 4060 8GB',
    brand: 'NVIDIA',
    category: 'gpu',
    categoryLabel: 'Ekran kartı',
    price: 13999,
    image: 'images/4060.jpg',
    badge: 'VERİMLİ',
    short: '1080p oyun ve yayın için',
    specs: {
      memory: '8 GB GDDR6',
      interface: 'PCIe 4.0',
      boost: '2.46 GHz',
      power: '115 W',
      length: '245 mm'
    },
    power: 115,
    length: 245
  },

  // Anakartlar (Motherboard)
  {
    id: 'mb-b650-tomahawk',
    name: 'MAG B650 TOMAHAWK WIFI',
    brand: 'MSI',
    category: 'motherboard',
    categoryLabel: 'Anakart',
    price: 9999,
    image: 'images/b650.jpg',
    badge: 'AM5 PLATFORM',
    short: 'Wi-Fi ve güçlü bağlantı seçenekleri',
    specs: {
      socket: 'AM5',
      memoryType: 'DDR5',
      formFactor: 'ATX',
      slots: '4 × DIMM',
      connectivity: 'Wi-Fi 6E'
    }
  },
  {
    id: 'mb-b650m-ds3h',
    name: 'B650M DS3H',
    brand: 'GIGABYTE',
    category: 'motherboard',
    categoryLabel: 'Anakart',
    price: 6499,
    image: 'images/b650m.jpg',
    badge: 'KOMPAKT',
    short: 'Temel AM5 sistemler için',
    specs: {
      socket: 'AM5',
      memoryType: 'DDR5',
      formFactor: 'mATX',
      slots: '4 × DIMM',
      connectivity: '2.5 GbE LAN'
    }
  },
  {
    id: 'mb-b760m-mortar',
    name: 'MAG B760M MORTAR WIFI',
    brand: 'MSI',
    category: 'motherboard',
    categoryLabel: 'Anakart',
    price: 8499,
    image: 'images/b760m.jpg',
    badge: 'LGA1700',
    short: 'Intel LGA1700 platformu',
    specs: {
      socket: 'LGA1700',
      memoryType: 'DDR5',
      formFactor: 'mATX',
      slots: '4 × DIMM',
      connectivity: 'Wi-Fi 6E'
    }
  },

  // Bellekler (RAM)
  {
    id: 'ram-vengeance-32',
    name: 'Vengeance 32GB DDR5',
    brand: 'CORSAIR',
    category: 'ram',
    categoryLabel: 'RAM',
    price: 3999,
    image: 'images/ram2.jpg',
    badge: '32 GB KIT',
    short: '2 × 16 GB yüksek hızlı bellek',
    specs: {
      capacity: '32 GB',
      type: 'DDR5',
      speed: '6000 MT/s',
      latency: 'CL36',
      modules: '2 × 16 GB'
    },
    memoryType: 'DDR5'
  },
  {
    id: 'ram-fury-16',
    name: 'Fury Beast 16GB DDR5',
    brand: 'KINGSTON',
    category: 'ram',
    categoryLabel: 'RAM',
    price: 2299,
    image: 'images/ram3.jpg',
    badge: 'GİRİŞ SEVİYESİ',
    short: 'Günlük kullanım için bellek',
    specs: {
      capacity: '16 GB',
      type: 'DDR5',
      speed: '5600 MT/s',
      latency: 'CL40',
      modules: '1 × 16 GB'
    },
    memoryType: 'DDR5'
  },
  {
    id: 'ram-vengeance-ddr4',
    name: 'Vengeance 32GB DDR4',
    brand: 'CORSAIR',
    category: 'ram',
    categoryLabel: 'RAM',
    price: 2799,
    image: 'images/ram4.jpg',
    badge: 'DDR4',
    short: 'DDR4 tabanlı sistemler için',
    specs: {
      capacity: '32 GB',
      type: 'DDR4',
      speed: '3600 MT/s',
      latency: 'CL18',
      modules: '2 × 16 GB'
    },
    memoryType: 'DDR4'
  },

  // Depolama (Storage)
  {
    id: 'ssd-990pro-2tb',
    name: '990 PRO 2TB NVMe',
    brand: 'SAMSUNG',
    category: 'storage',
    categoryLabel: 'Depolama',
    price: 5999,
    image: 'images/ssd1.jpg',
    badge: 'HIZLI DEPOLAMA',
    short: 'Yüksek hızlı PCIe 4.0 SSD',
    specs: {
      capacity: '2 TB',
      interface: 'NVMe PCIe 4.0',
      read: '7.450 MB/s',
      write: '6.900 MB/s',
      format: 'M.2 2280'
    }
  },
  {
    id: 'ssd-sn770-1tb',
    name: 'WD Black SN770 1TB',
    brand: 'WESTERN DIGITAL',
    category: 'storage',
    categoryLabel: 'Depolama',
    price: 2799,
    image: 'images/ssd2.jpg',
    badge: 'F/P SEÇİMİ',
    short: 'Oyun ve uygulamalar için SSD',
    specs: {
      capacity: '1 TB',
      interface: 'NVMe PCIe 4.0',
      read: '5.150 MB/s',
      write: '4.900 MB/s',
      format: 'M.2 2280'
    }
  },
  {
    id: 'ssd-870evo-1tb',
    name: '870 EVO 1TB SATA',
    brand: 'SAMSUNG',
    category: 'storage',
    categoryLabel: 'Depolama',
    price: 2499,
    image: 'images/ssd3.jpg',
    badge: 'SATA',
    short: 'Geniş uyumluluk sunan SATA SSD',
    specs: {
      capacity: '1 TB',
      interface: 'SATA 6 Gb/s',
      read: '560 MB/s',
      write: '530 MB/s',
      format: '2.5 inç'
    }
  },

  // Güç Kaynakları (PSU)
  {
    id: 'psu-rm850e',
    name: 'RM850e 850W Gold',
    brand: 'CORSAIR',
    category: 'psu',
    categoryLabel: 'Güç kaynağı',
    price: 5999,
    image: 'images/rm850e.jpg',
    badge: '80+ GOLD',
    short: 'Modüler ve verimli güç kaynağı',
    specs: {
      wattage: '850 W',
      efficiency: '80+ Gold',
      modular: 'Tam modüler',
      standard: 'ATX 3.0'
    },
    wattage: 850
  },
  {
    id: 'psu-mwe750',
    name: 'MWE Gold 750 V2',
    brand: 'COOLER MASTER',
    category: 'psu',
    categoryLabel: 'Güç kaynağı',
    price: 4299,
    image: 'images/gold750.jpg',
    badge: '80+ GOLD',
    short: 'Orta-üst seviye sistemler için',
    specs: {
      wattage: '750 W',
      efficiency: '80+ Gold',
      modular: 'Yarı modüler',
      standard: 'ATX'
    },
    wattage: 750
  },
  {
    id: 'psu-cv650',
    name: 'CV650 650W Bronze',
    brand: 'CORSAIR',
    category: 'psu',
    categoryLabel: 'Güç kaynağı',
    price: 2499,
    image: 'images/cv650.jpg',
    badge: 'GİRİŞ',
    short: 'Başlangıç sistemleri için',
    specs: {
      wattage: '650 W',
      efficiency: '80+ Bronze',
      modular: 'Modüler değil',
      standard: 'ATX'
    },
    wattage: 650
  },

  // Bilgisayar Kasaları (Case)
  {
    id: 'case-4000d',
    name: '4000D Airflow',
    brand: 'CORSAIR',
    category: 'case',
    categoryLabel: 'Kasa',
    price: 4999,
    image: 'images/4000d.jpg',
    badge: 'AIRFLOW',
    short: 'Geniş ve hava akışı odaklı kasa',
    specs: {
      formFactor: 'ATX / mATX',
      maxGpuLength: '360 mm',
      cooling: 'Ön mesh panel',
      fans: '2 fan dahil'
    },
    maxGpuLength: 360
  },
  {
    id: 'case-pop-mini',
    name: 'Pop Mini Air',
    brand: 'FRACTAL DESIGN',
    category: 'case',
    categoryLabel: 'Kasa',
    price: 3799,
    image: 'images/air.jpg',
    badge: 'KOMPAKT',
    short: 'Kompakt mATX kasa',
    specs: {
      formFactor: 'mATX / Mini-ITX',
      maxGpuLength: '340 mm',
      cooling: 'Mesh ön panel',
      fans: '3 fan dahil'
    },
    maxGpuLength: 340
  },
  {
    id: 'case-vision',
    name: 'Vision Compact',
    brand: 'NZXT',
    category: 'case',
    categoryLabel: 'Kasa',
    price: 5499,
    image: 'images/compact.jpg',
    badge: 'MINIMAL',
    short: 'Minimal tasarım, temperli cam',
    specs: {
      formFactor: 'ATX / mATX',
      maxGpuLength: '305 mm',
      cooling: 'Çift bölmeli tasarım',
      fans: '2 fan dahil'
    },
    maxGpuLength: 305
  }
];

const CATEGORY_INFO = [
  { key: 'cpu', label: 'İşlemci', hint: 'Sistemin işlem gücü', icon: '▦' },
  { key: 'gpu', label: 'Ekran kartı', hint: 'Grafik ve oyun performansı', icon: '▰' },
  { key: 'motherboard', label: 'Anakart', hint: 'Bileşenlerin buluştuğu nokta', icon: '▧' },
  { key: 'ram', label: 'Bellek (RAM)', hint: 'Çoklu görev performansı', icon: '▥' },
  { key: 'storage', label: 'Depolama', hint: 'Dosyaların için alan', icon: '▤' },
  { key: 'psu', label: 'Güç kaynağı', hint: 'Sisteme güç sağlar', icon: '◉' },
  { key: 'case', label: 'Bilgisayar kasası', hint: 'Bileşenlerin evi', icon: '▣' }
];

const SPEC_LABELS = {
  socket: 'Soket',
  cores: 'Çekirdek / izlek',
  frequency: 'Frekans',
  cache: 'Önbellek',
  tdp: 'TDP',
  memory: 'Bellek',
  interface: 'Arayüz',
  boost: 'Boost frekansı',
  power: 'Güç tüketimi',
  length: 'Kart uzunluğu',
  memoryType: 'Bellek tipi',
  formFactor: 'Form faktörü',
  slots: 'Bellek yuvası',
  connectivity: 'Bağlantı',
  capacity: 'Kapasite',
  type: 'Bellek türü',
  speed: 'Hız',
  latency: 'Gecikme',
  modules: 'Modül yapısı',
  read: 'Sıralı okuma',
  write: 'Sıralı yazma',
  format: 'Form faktörü',
  wattage: 'Güç',
  efficiency: 'Verimlilik',
  modular: 'Kablo yapısı',
  standard: 'Standart',
  maxGpuLength: 'Maks. ekran kartı uzunluğu',
  cooling: 'Soğutma',
  fans: 'Fanlar'
};

// Tek tıkla yüklenebilen uyumlu hazır sistem şablonları
const PRESET_BUILDS = [
  {
    id: 'preset-fp-1080p',
    tag: 'F/P · 1080P OYUN',
    title: 'Dengeli Başlangıç',
    desc: 'Ryzen 5 7600 + RTX 4060 · Kompakt ve verimli',
    parts: {
      cpu: 'cpu-ryzen-5-7600',
      gpu: 'gpu-rtx-4060',
      motherboard: 'mb-b650m-ds3h',
      ram: 'ram-fury-16',
      storage: 'ssd-sn770-1tb',
      psu: 'psu-cv650',
      case: 'case-pop-mini'
    }
  },
  {
    id: 'preset-1440p-pro',
    tag: '1440P · YÜKSEK FPS',
    title: 'Oyuncu Performans',
    desc: 'Ryzen 7 7800X3D + RTX 5070 · 32GB DDR5',
    parts: {
      cpu: 'cpu-ryzen-7-7800x3d',
      gpu: 'gpu-rtx-5070',
      motherboard: 'mb-b650-tomahawk',
      ram: 'ram-vengeance-32',
      storage: 'ssd-990pro-2tb',
      psu: 'psu-rm850e',
      case: 'case-4000d'
    }
  },
  {
    id: 'preset-creator',
    tag: 'YAZILIM · ÜRETKENLİK',
    title: 'Çoklu Görev & Kurgu',
    desc: 'Core i5-14600K + RX 7800 XT · 16GB VRAM',
    parts: {
      cpu: 'cpu-core-i5-14600k',
      gpu: 'gpu-rx-7800xt',
      motherboard: 'mb-b760m-mortar',
      ram: 'ram-vengeance-32',
      storage: 'ssd-990pro-2tb',
      psu: 'psu-mwe750',
      case: 'case-4000d'
    }
  }
];
