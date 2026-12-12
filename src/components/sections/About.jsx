import { useState } from 'react'
import { ImageOff } from 'lucide-react'

export default function About() {
  const [failed, setFailed] = useState(false)
  return (
    <section id="about" className="bg-mist py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 flex flex-col items-center text-center">
        <div className="h-44 w-44 overflow-hidden rounded-full border-4 border-teal bg-white grid place-items-center">
          {failed ? <ImageOff size={36} className="text-teal" /> : (
            <img src="/images/owner.png" alt="The Face Behind the Brand" className="h-full w-full object-cover" onError={() => setFailed(true)} />
          )}
        </div>
        <h2 className="mt-7 font-display text-3xl sm:text-4xl font-bold text-charcoal">Meet the Face Behind the Brand</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-charcoal/80 sm:text-base">
          Keji Bags and More is one of the best fashion vendors in Ibadan, here to serve you and give you the best.
          We sell different kinds of bags, perfumes and shoes to complement your outfit. Shop in retail or wholesale,
          and we deliver worldwide.
        </p>
      </div>
    </section>
  )
}
