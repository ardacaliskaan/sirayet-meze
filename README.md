# Sirayet Meze & Şarküteri

Sirayet Meze web sitesi - Next.js ile geliştirilmiş modern bir meze ve şarküteri e-vitrin sitesi.

## 🚀 Kurulum

### Gereksinimler
- Node.js 18+ 
- npm veya yarn

### Adımlar

1. **Projeyi VPS'e yükleyin:**
```bash
# Dosyaları VPS'e kopyalayın
scp -r sirayet-meze/ user@your-vps-ip:/var/www/
```

2. **Bağımlılıkları yükleyin:**
```bash
cd /var/www/sirayet-meze
npm install
```

3. **Production build alın:**
```bash
npm run build
```

4. **Başlatın:**
```bash
npm start
```

## 📁 Dosya Yapısı

```
sirayet-meze/
├── app/                    # Next.js App Router
│   ├── layout.js          # Ana layout
│   ├── page.js            # Ana sayfa
│   ├── globals.css        # Global stiller
│   ├── mezelerimiz/       # Mezeler sayfası
│   ├── sarkuteri/         # Şarküteri sayfası
│   ├── subelerimiz/       # Şubeler sayfası
│   ├── karabuk-sube/      # Karabük şube detay
│   ├── safranbolu-sube/   # Safranbolu şube detay
│   ├── iletisim/          # İletişim sayfası
│   └── hakkimizda/        # Hakkımızda sayfası
├── components/             # React bileşenleri
│   ├── Navbar.js          # Navigasyon
│   ├── Footer.js          # Footer
│   ├── HeroSlider.js      # Ana slider
│   ├── ProductCard.js     # Ürün kartı
│   ├── GallerySlider.js   # Galeri slider
│   ├── CTA.js             # Call to Action
│   ├── SectionTitle.js    # Bölüm başlığı
│   └── WhatsAppFloat.js   # WhatsApp butonu
├── public/                 # Statik dosyalar
│   └── images/            # Görseller
│       ├── logo.png       # Logo
│       ├── slider/        # Slider görselleri
│       ├── mezeler/       # Meze görselleri
│       ├── sarkuteri/     # Şarküteri görselleri
│       ├── gallery/       # Galeri görselleri
│       ├── subeler/       # Şube görselleri
│       └── about/         # Hakkımızda görselleri
├── package.json
├── next.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🖼️ Görseller

### Eklenecek Görseller:

#### `/public/images/logo.png`
- Sirayet Meze logosu

#### `/public/images/slider/`
- slide1.jpg, slide2.jpg, slide3.jpg, slide4.jpg, slide5.jpg

#### `/public/images/mezeler/`
- Tüm meze ürün görselleri (atom.jpg, acili-ezme.jpg, haydari.jpg, vb.)

#### `/public/images/sarkuteri/`
- Tüm şarküteri ürün görselleri (pastirma.jpg, sucuk.jpg, kasar.jpg, vb.)

#### `/public/images/gallery/`
- gallery1.jpg - gallery6.jpg (şube görselleri)

#### `/public/images/subeler/`
- karabuk.jpg, safranbolu.jpg
- karabuk-1.jpg - karabuk-4.jpg
- safranbolu-1.jpg - safranbolu-4.jpg

#### `/public/images/about/`
- hakkimizda.jpg

## 🗺️ Google Maps Ayarları

Şube sayfalarındaki `GOOGLE_MAPS_EMBED` değişkenlerini gerçek koordinatlarla güncelleyin:

### Karabük Şubesi
`app/karabuk-sube/page.js` dosyasında `GOOGLE_MAPS_EMBED` değişkenini güncelleyin.

### Safranbolu Şubesi
`app/safranbolu-sube/page.js` dosyasında `GOOGLE_MAPS_EMBED` değişkenini güncelleyin.

## 🔧 Nginx Konfigürasyonu

```nginx
server {
    listen 80;
    server_name sirayetmeze.com www.sirayetmeze.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🔒 SSL Sertifikası (Let's Encrypt)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d sirayetmeze.com -d www.sirayetmeze.com
```

## 📞 İletişim Bilgileri (Güncelleme)

- WhatsApp: +90 530 484 06 68
- Karabük Tel: Güncellenecek
- Safranbolu Tel: Güncellenecek
- E-posta: info@sirayetmeze.com

## 🛠️ PM2 ile Sürekli Çalıştırma

```bash
# PM2 yükle
npm install -g pm2

# Uygulamayı başlat
pm2 start npm --name "sirayet-meze" -- start

# Sistem başlangıcında otomatik başlat
pm2 startup
pm2 save
```

## 📝 Yapılacaklar

- [ ] Tüm görselleri ekle
- [ ] Google Maps koordinatlarını güncelle
- [ ] PDF'ten ürün bilgilerini ekle
- [ ] İletişim bilgilerini kontrol et
- [ ] SSL sertifikası kur
- [ ] SEO optimizasyonu yap

## 💻 Geliştirme

```bash
# Development modda çalıştır
npm run dev

# Build al
npm run build

# Production'da çalıştır
npm start
```

---

❤️ Sevgiyle hazırlandı - Sirayet Meze & Şarküteri
