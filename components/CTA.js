import Link from 'next/link'
import { ArrowRight, MessageCircle, Phone } from 'lucide-react'

const CTA = ({ 
  variant = 'contact', // 'contact' | 'whatsapp' | 'custom'
  title,
  description,
  buttonText,
  buttonLink,
  showWhatsApp = true
}) => {
  const defaultContent = {
    contact: {
      title: 'Bizimle İletişime Geçin',
      description: 'Sorularınız için bize ulaşın, size yardımcı olmaktan mutluluk duyarız.',
      buttonText: 'İletişim Sayfası',
      buttonLink: '/iletisim'
    },
    whatsapp: {
      title: 'Sipariş Vermek İster Misiniz?',
      description: 'WhatsApp üzerinden hızlıca sipariş verebilir, sorularınızı sorabilirsiniz.',
      buttonText: 'WhatsApp ile Ulaşın',
      buttonLink: 'https://wa.me/905304840668'
    }
  }

  const content = variant === 'custom' 
    ? { title, description, buttonText, buttonLink }
    : defaultContent[variant]

  const isExternal = content.buttonLink?.startsWith('http')

  return (
    <section className="py-16 bg-gradient-to-r from-primary to-primary-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
          {content.title}
        </h2>
        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
          {content.description}
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {isExternal ? (
            <a
              href={content.buttonLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105"
            >
              {variant === 'whatsapp' && <MessageCircle className="w-5 h-5" />}
              {content.buttonText}
              <ArrowRight className="w-5 h-5" />
            </a>
          ) : (
            <Link
              href={content.buttonLink}
              className="inline-flex items-center justify-center gap-2 bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105"
            >
              {content.buttonText}
              <ArrowRight className="w-5 h-5" />
            </Link>
          )}

          {showWhatsApp && variant !== 'whatsapp' && (
            <a
              href="https://wa.me/905304840668"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          )}
        </div>

        {/* Telefon Numarası */}
        <div className="mt-8 flex items-center justify-center gap-2 text-white/80">
          <Phone className="w-4 h-4" />
          <span>veya arayın:</span>
          <a href="tel:+905304840668" className="font-semibold hover:text-white transition-colors">
            +90 530 484 06 68
          </a>
        </div>
      </div>
    </section>
  )
}

export default CTA
