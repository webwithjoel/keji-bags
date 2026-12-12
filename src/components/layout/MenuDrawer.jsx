import { X, Camera, MessageCircle } from 'lucide-react'
import { business } from '../../data/content.js'

export default function MenuDrawer({ open, onClose }) {
  if (!open) return null

  const links = [
    ['Shop', '#categories'],
    ['Bags', '#featured'],
    ['Perfumes', '#featured'],
    ['Heels', '#featured'],
    ['Slippers', '#featured'],
    ['Featured', '#featured'],
    ['Reviews', '#reviews'],
    ['About', '#about'],
  ]

  return (
    <div className="fixed inset-0 z-50">
      <button className="absolute inset-0 bg-ink/50" aria-label="Close menu" onClick={onClose} />
      <aside className="absolute inset-y-0 left-0 w-[85%] max-w-sm bg-white shadow-2xl p-5" aria-label="Main menu">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/images/logo-mark.png" alt="" className="h-12 w-12 rounded-full" onError={(event) => { event.currentTarget.style.display = 'none' }} />
            <span className="font-display font-bold text-charcoal">{business.logoName}</span>
          </div>
          <button onClick={onClose} className="h-11 w-11 grid place-items-center rounded-full hover:bg-mist" aria-label="Close menu">
            <X size={22} />
          </button>
        </div>
        <nav className="mt-7 flex flex-col">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={onClose} className="min-h-11 flex items-center border-b border-mist px-1 font-medium">
              {label}
            </a>
          ))}
        </nav>
        <a href={business.whatsappUrl} target="_blank" rel="noreferrer" className="mt-6 min-h-11 rounded-full bg-teal px-5 flex items-center justify-center gap-2 text-white font-semibold">
          <MessageCircle size={18} /> Order on WhatsApp
        </a>
        <a href={business.instagramUrl} target="_blank" rel="noreferrer" className="mt-3 min-h-11 rounded-full border border-teal px-5 flex items-center justify-center gap-2 text-teal font-semibold">
          <Camera size={18} /> Instagram
        </a>
      </aside>
    </div>
  )
}
