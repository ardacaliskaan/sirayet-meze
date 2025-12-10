import ProductCard from '@/components/ProductCard'
import CTA from '@/components/CTA'
import SectionTitle from '@/components/SectionTitle'

export const metadata = {
  title: 'Mezelerimiz | Sirayet Meze & Şarküteri',
  description: 'Sirayet Meze - Birbirinden lezzetli, geleneksel tariflerle hazırlanan taze mezelerimizi keşfedin.',
}

// Tüm Mezeler - 60 civarı ürün (PDF'ten çıkartılacak)
const mezeler = [
  { id: 1, name: 'Atom', description: 'Özel baharatlarla hazırlanan enfes lezzet', image: '/images/mezeler/atom.jpg' },
  { id: 2, name: 'Acılı Ezme', description: 'Geleneksel tarif ile hazırlanan acılı ezme', image: '/images/mezeler/acili-ezme.jpg' },
  { id: 3, name: 'Haydari', description: 'Yoğurt bazlı, sarımsaklı nefis meze', image: '/images/mezeler/haydari.jpg' },
  { id: 4, name: 'Muhammara', description: 'Cevizli, biberli özel sos', image: '/images/mezeler/muhammara.jpg' },
  { id: 5, name: 'Babagannuş', description: 'Közlenmiş patlıcan ile hazırlanan klasik', image: '/images/mezeler/babaganus.jpg' },
  { id: 6, name: 'Humus', description: 'Nohut ezmesi, tahini ve zeytinyağı', image: '/images/mezeler/humus.jpg' },
  { id: 7, name: 'Patlıcan Salatası', description: 'Közlenmiş patlıcan salatası', image: '/images/mezeler/patlican-salatasi.jpg' },
  { id: 8, name: 'Havuç Tarator', description: 'Yoğurtlu havuç ezmesi', image: '/images/mezeler/havuc-tarator.jpg' },
  { id: 9, name: 'Fava', description: 'Geleneksel bakla ezmesi', image: '/images/mezeler/fava.jpg' },
  { id: 10, name: 'Cacık', description: 'Yoğurt, salatalık ve nane', image: '/images/mezeler/cacik.jpg' },
  { id: 11, name: 'Şakşuka', description: 'Kızarmış patlıcan ve biber', image: '/images/mezeler/saksuka.jpg' },
  { id: 12, name: 'Soslu Patlıcan', description: 'Domates soslu patlıcan', image: '/images/mezeler/soslu-patlican.jpg' },
  { id: 13, name: 'Zeytinyağlı Yaprak Sarma', description: 'El yapımı zeytinyağlı sarma', image: '/images/mezeler/yaprak-sarma.jpg' },
  { id: 14, name: 'Kısır', description: 'Bulgur salatası', image: '/images/mezeler/kisir.jpg' },
  { id: 15, name: 'Mercimek Köftesi', description: 'Geleneksel mercimek köftesi', image: '/images/mezeler/mercimek-koftesi.jpg' },
  { id: 16, name: 'Piyaz', description: 'Kuru fasulye salatası', image: '/images/mezeler/piyaz.jpg' },
  { id: 17, name: 'Karnabahar Kızartma', description: 'Kızarmış karnabahar', image: '/images/mezeler/karnabahar.jpg' },
  { id: 18, name: 'Kabak Mücver', description: 'Kabak ve yeşillik mücveri', image: '/images/mezeler/mucver.jpg' },
  { id: 19, name: 'Patates Salatası', description: 'Mayonezli patates salatası', image: '/images/mezeler/patates-salatasi.jpg' },
  { id: 20, name: 'Rus Salatası', description: 'Klasik rus salatası', image: '/images/mezeler/rus-salatasi.jpg' },
  { id: 21, name: 'Amerikan Salatası', description: 'Amerikan usulü salata', image: '/images/mezeler/amerikan-salatasi.jpg' },
  { id: 22, name: 'Tarama', description: 'Balık yumurtası ezmesi', image: '/images/mezeler/tarama.jpg' },
  { id: 23, name: 'Midye Tava', description: 'Kızarmış midye', image: '/images/mezeler/midye-tava.jpg' },
  { id: 24, name: 'Karides Güveç', description: 'Fırında karides', image: '/images/mezeler/karides-guvec.jpg' },
  { id: 25, name: 'Lakerda', description: 'Salamura palamut', image: '/images/mezeler/lakerda.jpg' },
  { id: 26, name: 'Ahtapot Salatası', description: 'Marine ahtapot', image: '/images/mezeler/ahtapot.jpg' },
  { id: 27, name: 'Semizotu Salatası', description: 'Yoğurtlu semizotu', image: '/images/mezeler/semizotu.jpg' },
  { id: 28, name: 'Kereviz Salatası', description: 'Zeytinyağlı kereviz', image: '/images/mezeler/kereviz.jpg' },
  { id: 29, name: 'Enginar', description: 'Zeytinyağlı enginar', image: '/images/mezeler/enginar.jpg' },
  { id: 30, name: 'Barbunya Pilaki', description: 'Zeytinyağlı barbunya', image: '/images/mezeler/barbunya.jpg' },
  { id: 31, name: 'Börülce Salatası', description: 'Börülce ezmesi', image: '/images/mezeler/borulce.jpg' },
  { id: 32, name: 'Zeytinyağlı Taze Fasulye', description: 'Taze fasulye yemeği', image: '/images/mezeler/taze-fasulye.jpg' },
  { id: 33, name: 'İmam Bayıldı', description: 'Zeytinyağlı imam bayıldı', image: '/images/mezeler/imam-bayildi.jpg' },
  { id: 34, name: 'Karnıyarık', description: 'Kıymalı patlıcan', image: '/images/mezeler/karniyarik.jpg' },
  { id: 35, name: 'Ali Nazik', description: 'Patlıcan ve yoğurt', image: '/images/mezeler/ali-nazik.jpg' },
  { id: 36, name: 'Hünkar Beğendi', description: 'Patlıcan püresi', image: '/images/mezeler/hunkar-begendi.jpg' },
  { id: 37, name: 'Fellah Köftesi', description: 'Geleneksel fellah köftesi', image: '/images/mezeler/fellah-koftesi.jpg' },
  { id: 38, name: 'İçli Köfte', description: 'El yapımı içli köfte', image: '/images/mezeler/icli-kofte.jpg' },
  { id: 39, name: 'Çiğ Köfte', description: 'Etsiz çiğ köfte', image: '/images/mezeler/cig-kofte.jpg' },
  { id: 40, name: 'Yoğurtlu Köfte', description: 'Yoğurt soslu köfte', image: '/images/mezeler/yogurtlu-kofte.jpg' },
  { id: 41, name: 'Arnavut Ciğeri', description: 'Soğanlı ciğer', image: '/images/mezeler/arnavut-cigeri.jpg' },
  { id: 42, name: 'Topik', description: 'Nohutlu topik', image: '/images/mezeler/topik.jpg' },
  { id: 43, name: 'Pancar Salatası', description: 'Yoğurtlu pancar', image: '/images/mezeler/pancar.jpg' },
  { id: 44, name: 'Kabak Salatası', description: 'Yoğurtlu kabak', image: '/images/mezeler/kabak-salatasi.jpg' },
  { id: 45, name: 'Ezme Salata', description: 'Domates biber ezme', image: '/images/mezeler/ezme-salata.jpg' },
  { id: 46, name: 'Çoban Salatası', description: 'Klasik çoban salata', image: '/images/mezeler/coban-salatasi.jpg' },
  { id: 47, name: 'Mevsim Salatası', description: 'Taze mevsim yeşillikleri', image: '/images/mezeler/mevsim-salatasi.jpg' },
  { id: 48, name: 'Roka Salatası', description: 'Parmesanlı roka', image: '/images/mezeler/roka.jpg' },
  { id: 49, name: 'Cevizli Biber', description: 'Ceviz dolgulu biber', image: '/images/mezeler/cevizli-biber.jpg' },
  { id: 50, name: 'Sarımsaklı Mantar', description: 'Sarımsaklı sote mantar', image: '/images/mezeler/sarimsak-mantar.jpg' },
  { id: 51, name: 'Kremalı Mantar', description: 'Kremalı mantar sote', image: '/images/mezeler/kremali-mantar.jpg' },
  { id: 52, name: 'Marine Biber', description: 'Zeytinyağlı marine biber', image: '/images/mezeler/marine-biber.jpg' },
  { id: 53, name: 'Kapya Biber Dolması', description: 'Zeytinyağlı biber dolması', image: '/images/mezeler/biber-dolmasi.jpg' },
  { id: 54, name: 'Kabak Dolması', description: 'Zeytinyağlı kabak dolması', image: '/images/mezeler/kabak-dolmasi.jpg' },
  { id: 55, name: 'Domates Dolması', description: 'Pirinçli domates dolması', image: '/images/mezeler/domates-dolmasi.jpg' },
  { id: 56, name: 'Pırasa Yemeği', description: 'Zeytinyağlı pırasa', image: '/images/mezeler/pirasa.jpg' },
  { id: 57, name: 'Ispanak Tarator', description: 'Yoğurtlu ıspanak', image: '/images/mezeler/ispanak-tarator.jpg' },
  { id: 58, name: 'Közlenmiş Biber', description: 'Sarımsaklı közlenmiş biber', image: '/images/mezeler/kozlenmis-biber.jpg' },
  { id: 59, name: 'Yoğurtlu Patlıcan', description: 'Sarımsaklı yoğurtlu patlıcan', image: '/images/mezeler/yogurtlu-patlican.jpg' },
  { id: 60, name: 'Çerkez Tavuğu', description: 'Geleneksel çerkez tavuğu', image: '/images/mezeler/cerkez-tavugu.jpg' },
]

export default function MezelerimizPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-b from-dark-light to-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            <span className="gradient-text">Mezelerimiz</span>
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            Geleneksel tariflerle, taze malzemelerle özenle hazırlanan mezelerimizle 
            sofralarınıza lezzet katıyoruz. Her bir meze, yılların deneyimi ve 
            sevgiyle hazırlanmaktadır.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <span className="bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium">
              🥗 60+ Çeşit Meze
            </span>
            <span className="bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium">
              ✨ Günlük Taze
            </span>
            <span className="bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium">
              🏆 Geleneksel Lezzet
            </span>
          </div>
        </div>
      </section>

      {/* Ürün Listesi */}
      <section className="py-16 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Tüm Mezelerimiz"
            subtitle="Birbirinden lezzetli, özenle hazırlanmış meze çeşitlerimiz"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {mezeler.map((meze) => (
              <ProductCard key={meze.id} product={meze} />
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <CTA variant="whatsapp" />
    </div>
  )
}
