import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'

export const metadata = {
  title: 'Sirayet Meze & Şarküteri | Karabük & Safranbolu',
  description: 'Sirayet Meze - Geleneksel lezzetler, taze mezeler ve kaliteli şarküteri ürünleri. Karabük ve Safranbolu şubelerimizle hizmetinizdeyiz.',
  keywords: 'meze, şarküteri, karabük, safranbolu, sirayet meze, geleneksel lezzetler',
  openGraph: {
    title: 'Sirayet Meze & Şarküteri',
    description: 'Geleneksel lezzetler, taze mezeler ve kaliteli şarküteri ürünleri',
    url: 'https://sirayetmeze.com',
    siteName: 'Sirayet Meze',
    locale: 'tr_TR',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  )
}
