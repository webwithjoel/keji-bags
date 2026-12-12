import { X } from 'lucide-react'
import { products } from '../../data/products.js'
import ProductCard from './ProductCard.jsx'

export default function CategoryPanel({ category, open, onClose, onCustomize }) {
  if (!open) return null
  const items = products.filter((product) => product.category === category?.id)

  return (
    <div className="fixed inset-0 z-[55]">
      <button className="absolute inset-0 bg-ink/55" aria-label="Close category" onClick={onClose} />
      <aside className="absolute bottom-0 left-0 right-0 max-h-[88vh] overflow-y-auto rounded-t-3xl bg-white p-4 sm:left-auto sm:top-0 sm:max-h-none sm:w-[520px] sm:rounded-none">
        <div className="sticky top-0 z-10 flex min-h-14 items-center justify-between bg-white">
          <h2 className="font-display text-2xl font-bold text-charcoal">{category.name}</h2>
          <button onClick={onClose} className="h-11 w-11 grid place-items-center rounded-full bg-mist" aria-label="Close"><X size={22} /></button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {items.map((product) => <ProductCard key={product.id} product={product} onCustomize={onCustomize} />)}
        </div>
      </aside>
    </div>
  )
}
