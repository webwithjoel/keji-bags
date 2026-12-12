import { Menu, ShoppingBag } from 'lucide-react'
import { business } from '../../data/content.js'

export default function Header({ onMenu, onCart, count = 0 }) {
  return (
    <header className="sticky top-0 z-40 h-16 sm:h-[72px] bg-white/95 backdrop-blur border-b border-mist">
      <div className="mx-auto h-full max-w-7xl px-4 flex items-center justify-between">
        <button onClick={onMenu} className="h-11 w-11 grid place-items-center rounded-full hover:bg-mist" aria-label="Open menu">
          <Menu size={24} />
        </button>
        <a href="#" className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2" aria-label={business.name}>
          <img src="/images/logo-mark.png" alt="" className="h-10 w-10 rounded-full" onError={(event) => { event.currentTarget.style.display = 'none' }} />
          <span className="hidden sm:block font-display text-lg font-bold text-charcoal">{business.logoName}</span>
        </a>
        <button onClick={onCart} className="relative h-11 w-11 grid place-items-center rounded-full hover:bg-mist" aria-label="Open cart">
          <ShoppingBag size={23} />
          {count > 0 && <span className="absolute -top-0.5 right-0 h-5 min-w-5 px-1 rounded-full bg-sky text-white text-[10px] font-bold grid place-items-center">{count}</span>}
        </button>
      </div>
    </header>
  )
}
