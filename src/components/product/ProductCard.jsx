import { ImageOff } from 'lucide-react'
import { useState } from 'react'

export default function ProductCard({ product, onCustomize }) {
  const [failed, setFailed] = useState(false)
  const price = product.price.toLocaleString('en-NG')

  return (
    <article className="overflow-hidden rounded-2xl border border-mist bg-white shadow-sm">
      <div className="aspect-[4/5] bg-mist grid place-items-center overflow-hidden">
        {failed ? (
          <div className="h-full w-full bg-teal grid place-items-center text-white"><ImageOff size={36} /></div>
        ) : (
          <img src={product.image} alt="" className="h-full w-full object-cover" onError={() => setFailed(true)} />
        )}
      </div>
      <div className="p-3 sm:p-4">
        <h3 className="min-h-10 font-display text-base sm:text-lg leading-tight font-bold text-charcoal">{product.name}</h3>
        <p className="mt-1 text-sm font-semibold text-teal">From <span>₦{price}</span></p>
        {product.note && <p className="mt-1 text-xs text-charcoal/60">{product.note}</p>}
        <button onClick={() => onCustomize?.(product)} className="mt-3 min-h-11 w-full rounded-full bg-teal px-4 text-sm font-semibold text-white">
          Customize
        </button>
      </div>
    </article>
  )
}
