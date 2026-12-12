import { Camera, MessageCircle } from 'lucide-react'
import { business, pageCopy } from '../../data/content.js'

export default function Footer() {
  return (
    <footer className="bg-teal-deep text-white">
      <div className="mx-auto max-w-7xl px-5 py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src="/images/logo-mark-light.png" alt="" className="h-14 w-14 rounded-full" onError={(event) => { event.currentTarget.style.display = 'none' }} />
          <p className="mt-3 font-display text-xl">{business.logoName}</p>
        </div>
        <div>
          <h2 className="font-semibold">Visit us</h2>
          <p className="mt-3 text-sm text-white/80">{business.address}</p>
        </div>
        <div>
          <h2 className="font-semibold">Connect</h2>
          <a href={business.whatsappUrl} className="mt-3 flex min-h-11 items-center gap-2 text-sm text-white/90"><MessageCircle size={18} /> {business.whatsapp}</a>
          <a href={business.instagramUrl} className="flex min-h-11 items-center gap-2 text-sm text-white/90"><Camera size={18} /> {business.instagram}</a>
        </div>
        <div>
          <h2 className="font-semibold">Quick links</h2>
          <div className="mt-3 grid text-sm text-white/90">
            <a className="min-h-11 flex items-center" href="#featured">Featured</a>
            <a className="min-h-11 flex items-center" href="#reviews">Reviews</a>
            <a className="min-h-11 flex items-center" href="#about">About</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-white/65">{pageCopy.footerNote}</div>
    </footer>
  )
}
