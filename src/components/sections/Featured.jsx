import { products } from '../../data/products.js'
import ProductCard from '../product/ProductCard.jsx'

export default function Featured({ onCustomize }) {
  const featured = products.filter((product) => product.featured).slice(0, 8)

  return (
    <section id="featured" className="bg-mist py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal">Featured picks</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {featured.map((product) => <ProductCard key={product.id} product={product} onCustomize={onCustomize} />)}
        </div>
      </div>
    </section>
  )
}
