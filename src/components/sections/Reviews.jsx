import { useState } from 'react'
import { reviews } from '../../data/reviews.js'

export default function Reviews() {
  const [active, setActive] = useState(0)

  return (
    <section id="reviews" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal">What customers say</h2>
        <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4" onScroll={(event) => {
          const width = event.currentTarget.firstElementChild?.getBoundingClientRect().width || 1
          setActive(Math.round(event.currentTarget.scrollLeft / (width + 16)))
        }}>
          {reviews.map((src, index) => (
            <img key={src} src={src} alt={`Customer review ${index + 1}`} onError={(event) => { event.currentTarget.style.display = 'none' }}
              className="h-72 w-[78%] shrink-0 snap-center rounded-2xl object-contain sm:h-[420px] sm:w-[45%] lg:w-[32%]" />
          ))}
        </div>
        <div className="mt-2 flex justify-center gap-2">
          {reviews.map((_, index) => (
            <span key={index} className={`h-2 rounded-full ${active === index ? 'w-6 bg-teal' : 'w-2 bg-mist'}`} />
          ))}
        </div>
      </div>
    </section>
  )
}
