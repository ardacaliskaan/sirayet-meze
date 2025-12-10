import Image from 'next/image'
import CTA from '@/components/CTA'
import { MapPin, Phone, Clock, Navigation } from 'lucide-react'

export const metadata = {
  title: 'Karabük Şubemiz | Sirayet Meze & Şarküteri',
  description: 'Sirayet Meze Karabük şubesi - Merkez konumumuz, çalışma saatlerimiz ve iletişim bilgilerimiz.',
}

// Google Maps Embed URL - Karabük koordinatları (örnek)
// Gerçek koordinatları buraya ekleyeceksiniz
const GOOGLE_MAPS_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48562.92947364886!2d32.60736!3d41.20078!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x409d8a76f5e8a3e7%3A0x9f0e8c7d5b6a4c3e!2sKarab%C3%BCk%20Merkez!5e0!3m2!1str!2str!4v1699999999999!5m2!1str!2str"

const galeri = [
  { id: 1, src: '/images/subeler/karabuk-1.jpg', alt: 'Karabük Şube İç Mekan' },
  { id: 2, src: '/images/subeler/karabuk-2.jpg', alt: 'Karabük Şube Ürünler' },
  { id: 3, src: '/images/subeler/karabuk-3.jpg', alt: 'Karabük Şube Vitrin' },
  { id: 4, src: '/images/subeler/karabuk-4.jpg', alt: 'Karabük Şube Dış Mekan' },
]

export default function KarabukSubePage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-dark-light to-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/images/subeler/karabuk.jpg"
            alt="Karabük Şube"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            📍 Karabük Merkez
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            <span className="gradient-text">Karabük</span> Şubemiz
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
            Karabük'ün kalbinde, merkezi konumumuzda sizleri ağırlamaktan mutluluk duyuyoruz. 
            Taze mezeler ve kaliteli şarküteri ürünleri için bizi ziyaret edin.
          </p>
        </div>
      </section>

      {/* İletişim Bilgileri */}
      <section className="py-16 bg-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* Adres */}
            <div className="bg-dark-light rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <MapPin className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Adres</h3>
              <p className="text-gray-400">
                Merkez Mahallesi, Ana Cadde No: 123<br />
                Karabük Merkez, 78100
              </p>
            </div>

            {/* Telefon */}
            <div className="bg-dark-light rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <Phone className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Telefon</h3>
              <a href="tel:+905304840668" className="text-gray-400 hover:text-primary transition-colors block">
                +90 530 484 06 68
              </a>
              <a href="tel:+903701234567" className="text-gray-400 hover:text-primary transition-colors block mt-1">
                +90 370 123 45 67
              </a>
            </div>

            {/* Çalışma Saatleri */}
            <div className="bg-dark-light rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <Clock className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Çalışma Saatleri</h3>
              <p className="text-gray-400">
                Pazartesi - Cumartesi: 09:00 - 21:00<br />
                Pazar: 10:00 - 20:00
              </p>
            </div>
          </div>

          {/* Google Maps */}
          <div className="map-container">
            <iframe
              src={GOOGLE_MAPS_EMBED}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Karabük Şube Konumu"
              className="w-full"
            />
          </div>

          {/* Yol Tarifi Butonu */}
          <div className="text-center mt-6">
            <a
              href="https://www.google.com/maps/dir//Karab%C3%BCk+Merkez"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-medium transition-all duration-300"
            >
              <Navigation className="w-5 h-5" />
              Yol Tarifi Al
            </a>
          </div>
        </div>
      </section>

      {/* Galeri */}
      <section className="py-16 bg-dark-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-center text-white mb-10 section-title">
            Şubemizden Kareler
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {galeri.map((foto) => (
              <div 
                key={foto.id} 
                className="relative h-64 rounded-xl overflow-hidden group"
              >
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA 
        variant="custom"
        title="Karabük Şubemize Bekleriz"
        description="Taze mezeler ve kaliteli şarküteri ürünleri için bizi ziyaret edin veya WhatsApp'tan sipariş verin."
        buttonText="WhatsApp ile Sipariş"
        buttonLink="https://wa.me/905304840668"
        showWhatsApp={false}
      />
    </div>
  )
}
