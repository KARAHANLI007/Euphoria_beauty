# BeautyCenter Admin - Güzellik Merkezi Yönetim Sistemi

Modern, responsive ve kullanıcı dostu bir güzellik merkezi yönetim sistemi. Node.js, Express, EJS ve Chart.js kullanılarak geliştirilmiştir.

## 🚀 Özellikler

### 📊 Dashboard
- Gerçek zamanlı istatistikler
- Bugünkü randevular
- Son müşteriler
- Personel performansı
- Gelir-gider grafikleri
- Hızlı işlem butonları

### 📅 Randevu Yönetimi
- Randevu oluşturma, düzenleme, silme
- Tarih ve saat filtreleme
- Personel ve müşteri atama
- Durum takibi (Planlandı, Onaylandı, Tamamlandı, İptal)
- Randevu arama ve filtreleme

### 👥 Müşteri Yönetimi
- Müşteri kayıt sistemi
- Detaylı müşteri bilgileri
- İletişim bilgileri
- Randevu geçmişi
- Müşteri arama ve filtreleme

### 👨‍💼 Personel Yönetimi
- Personel kayıt sistemi
- Pozisyon ve uzmanlık alanları
- Maaş takibi
- Performans metrikleri
- Personel durumu yönetimi

### 📦 Ürün Yönetimi
- Ürün kataloğu
- Stok takibi
- Kategori yönetimi
- Fiyat ve maliyet takibi
- Düşük stok uyarıları

### 💰 Finans Yönetimi
- Gelir-gider takibi
- Kategori bazında analiz
- Grafik ve raporlar
- İşlem geçmişi
- Kar-zarar hesaplaması

### ⚙️ Sistem Ayarları
- Genel ayarlar
- İşletme bilgileri
- Bildirim ayarları
- Güvenlik ayarları
- Yedekleme sistemi

## 🛠️ Teknolojiler

- **Backend**: Node.js, Express.js
- **Template Engine**: EJS
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Charts**: Chart.js
- **Icons**: Font Awesome
- **Styling**: Custom CSS with CSS Variables
- **Authentication**: Express Session

## 📦 Kurulum

### Gereksinimler
- Node.js (v14 veya üzeri)
- npm veya yarn

### Adımlar

1. **Projeyi klonlayın**
```bash
git clone <repository-url>
cd güzellikmerkezi
```

2. **Bağımlılıkları yükleyin**
```bash
npm install
```

3. **Sunucuyu başlatın**
```bash
npm start
```

4. **Geliştirme modunda çalıştırın**
```bash
npm run dev
```

5. **Tarayıcıda açın**
```
http://localhost:3000
```

## 🔐 Giriş Bilgileri

**Varsayılan Admin Hesabı:**
- Kullanıcı Adı: `admin`
- Şifre: `password`

## 📱 Responsive Tasarım

- **Desktop**: Tam özellikli dashboard
- **Tablet**: Uyarlanmış layout
- **Mobile**: Hamburger menü ve optimize edilmiş arayüz

## 🎨 Tasarım Özellikleri

- **Tema**: Koyu mavi + beyaz kontrast
- **Renkler**: Modern ve profesyonel
- **Animasyonlar**: Smooth transitions ve hover efektleri
- **Preloader**: Sayfa yükleme animasyonu
- **Icons**: Font Awesome icon seti

## 📊 Grafik ve Raporlar

- **Gelir-Gider Grafiği**: Zaman bazlı analiz
- **Kategori Analizi**: Doughnut chart
- **Performans Metrikleri**: Personel bazlı istatistikler
- **İstatistik Kartları**: Önemli KPI'lar

## 🔧 API Endpoints

### Randevular
- `GET /api/appointments` - Tüm randevular
- `POST /api/appointments` - Yeni randevu
- `PUT /api/appointments/:id` - Randevu güncelle
- `DELETE /api/appointments/:id` - Randevu sil

### Müşteriler
- `GET /api/customers` - Tüm müşteriler
- `POST /api/customers` - Yeni müşteri
- `PUT /api/customers/:id` - Müşteri güncelle
- `DELETE /api/customers/:id` - Müşteri sil

### Personel
- `GET /api/staff` - Tüm personel
- `POST /api/staff` - Yeni personel
- `PUT /api/staff/:id` - Personel güncelle
- `DELETE /api/staff/:id` - Personel sil

### Ürünler
- `GET /api/products` - Tüm ürünler
- `POST /api/products` - Yeni ürün
- `PUT /api/products/:id` - Ürün güncelle
- `DELETE /api/products/:id` - Ürün sil

### Finans
- `GET /api/finances` - Tüm işlemler
- `POST /api/finances` - Yeni işlem
- `PUT /api/finances/:id` - İşlem güncelle
- `DELETE /api/finances/:id` - İşlem sil

## 📁 Proje Yapısı

```
güzellikmerkezi/
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   ├── api.js
│   │   ├── dashboard.js
│   │   ├── appointments.js
│   │   ├── customers.js
│   │   ├── staff.js
│   │   ├── products.js
│   │   ├── finances.js
│   │   └── settings.js
│   └── images/
├── views/
│   ├── layout.ejs
│   ├── login.ejs
│   ├── dashboard.ejs
│   ├── appointments.ejs
│   ├── customers.ejs
│   ├── staff.ejs
│   ├── products.ejs
│   ├── finances.ejs
│   └── settings.ejs
├── server.js
├── package.json
└── README.md
```

## 🚀 Geliştirme

### Yeni Özellik Ekleme
1. İlgili view dosyasını düzenleyin
2. JavaScript dosyasını güncelleyin
3. API endpoint'ini ekleyin
4. CSS stillerini güncelleyin

### Veritabanı Entegrasyonu
Mevcut sistem in-memory veri kullanır. Gerçek bir veritabanı için:
1. MongoDB, PostgreSQL veya MySQL bağlantısı ekleyin
2. Mongoose, Sequelize veya benzeri ORM kullanın
3. API fonksiyonlarını güncelleyin

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Commit yapın (`git commit -m 'Add some AmazingFeature'`)
4. Push yapın (`git push origin feature/AmazingFeature`)
5. Pull Request oluşturun

## 📞 İletişim

Proje hakkında sorularınız için issue açabilirsiniz.

---

**BeautyCenter Admin** - Modern güzellik merkezi yönetimi için tasarlandı. 💄✨
