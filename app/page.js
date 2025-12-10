import HeroSlider from '@/components/HeroSlider'
import ProductCard from '@/components/ProductCard'
import GallerySlider from '@/components/GallerySlider'
import CTA from '@/components/CTA'
import SectionTitle from '@/components/SectionTitle'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

// Favori Mezeler Data
const favoriMezeler = [
  {
    id: 1,
    name: 'Atom',
    description: 'Özel baharatlarla hazırlanan enfes lezzet',
    image: '/images/mezeler/atom.jpg',
    badge: 'Favoriler'
  },
  {
    id: 2,
    name: 'Acılı Ezme',
    description: 'Geleneksel tarif ile hazırlanan acılı ezme',
    image: '/images/mezeler/acili-ezme.jpg',
    badge: 'Favoriler'
  },
  {
    id: 3,
    name: 'Haydari',
    description: 'Yoğurt bazlı, sarımsaklı nefis meze',
    image: '/images/mezeler/haydari.jpg',
    badge: 'Favoriler'
  },
  {
    id: 4,
    name: 'Muhammara',
    description: 'Cevizli, biberli özel sos',
    image: '/images/mezeler/muhammara.jpg',
    badge: 'Favoriler'
  },
  {
    id: 5,
    name: 'Babagannuş',
    description: 'Közlenmiş patlıcan ile hazırlanan klasik',
    image: '/images/mezeler/babaganus.jpg',
    badge: 'Favoriler'
  }
]

// Favori Şarküteri Data
const favoriSarkuteri = [
  {
    id: 1,
    name: 'Pastırma',
    description: 'Geleneksel usullerle hazırlanan pastırma',
    image: '/images/sarkuteri/pastirma.jpg',
    badge: 'Özel'
  },
  {
    id: 2,
    name: 'Sucuk',
    description: 'El yapımı, doğal baharatlı sucuk',
    image: '/images/sarkuteri/sucuk.jpg',
    badge: 'Özel'
  },
  {
    id: 3,
    name: 'Kaşar Peyniri',
    description: 'Taze, doğal kaşar peyniri',
    image: '/images/sarkuteri/kasar.jpg',
    badge: 'Özel'
  },
  {
    id: 4,
    name: 'Zeytin Çeşitleri',
    description: 'Ege ve Güney zeytinleri',
    image: '/images/sarkuteri/zeytin.jpg',
    badge: 'Özel'
  },
  {
    id: 5,
    name: 'Kavurma',
    description: 'Geleneksel kavurma lezzeti',
    image: '/images/sarkuteri/kavurma.jpg',
    badge: 'Özel'
  }
]

export default function Home() {
  return (
    <>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Favori Mezelerimiz */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Favori Mezelerimiz"
            subtitle="En çok tercih edilen, birbirinden lezzetli mezelerimiz"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {favoriMezeler.map((meze) => (
              <ProductCard key={meze.id} product={meze} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/mezelerimiz"
              className="inline-flex items-center gap-2 text-primary hover:text-primary-light font-medium text-lg transition-colors"
            >
              Tüm Mezelerimizi Görüntüle
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Favori Şarküteri Ürünlerimiz */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Favori Şarküteri Ürünlerimiz"
            subtitle="Kaliteli ve taze şarküteri ürünlerimiz"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {favoriSarkuteri.map((urun) => (
              <ProductCard key={urun.id} product={urun} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/sarkuteri"
              className="inline-flex items-center gap-2 text-primary hover:text-primary-light font-medium text-lg transition-colors"
            >
              Tüm Şarküteri Ürünlerini Görüntüle
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Şubelerimizden Görüntüler */}
      <GallerySlider />

      {/* İletişim CTA */}
      <CTA variant="contact" />
    </>
  )
}
