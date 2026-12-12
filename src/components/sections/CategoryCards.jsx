import { ArrowRight } from 'lucide-react'
import { categories } from '../../data/categories.js'

export default function CategoryCards({ onCategory }) {
  return (
    <section id="categories" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal">Shop by category</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {categories.map((category) => (
            <button key={category.id} type="button" onClick={() => onCategory(category)} className="relative aspect-[4/5] overflow-hidden rounded-2xl text-left">
              <img src={category.image} alt="" className="h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = 'none' }} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex min-h-16 items-center justify-between px-4 text-white">
                <span className="font-display text-xl font-bold">{category.name}</span>
                <ArrowRight size={20} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
