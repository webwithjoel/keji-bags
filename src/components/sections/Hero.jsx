import { ArrowRight, MessageCircle } from 'lucide-react'
import { business, pageCopy } from '../../data/content.js'

export default function Hero() {
  return (
    <section className="relative min-h-[520px] sm:min-h-[580px] bg-cover bg-center flex items-end" style={{ backgroundImage: "url('/images/hero.jpg')" }}>
      <div className="absolute inset-0 bg-gradient-to-r from-teal-deep/95 via-teal-deep/75 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 sm:px-8 sm:pb-16">
        <div className="max-w-xl">
          <img src="/images/logo-mark.png" alt="" className="mb-5 h-16 w-16 rounded-full" onError={(event) => { event.currentTarget.style.display = 'none' }} />
          <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] text-white font-bold">{pageCopy.heroHeadline}</h1>
          <p className="mt-4 text-white/90 text-base sm:text-lg">{pageCopy.heroSub}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#categories" className="min-h-11 rounded-full bg-white px-6 flex items-center gap-2 text-teal-deep font-semibold">
              {pageCopy.heroShop} <ArrowRight size={18} />
            </a>
            <a href={business.whatsappUrl} target="_blank" rel="noreferrer" className="min-h-11 rounded-full bg-sky px-6 flex items-center gap-2 text-white font-semibold">
              <MessageCircle size={18} /> {pageCopy.heroWhatsApp}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
