import { useState } from 'react'

export default function NewsletterCTA() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="bg-teal-deep py-12 sm:py-16">
      <div className="mx-auto max-w-2xl px-5 text-center text-white">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Subscribe to Keji Bags and More</h2>
        <p className="mt-3 text-sm text-white/80 sm:text-base">Sign up to get exclusive email updates directly from me.</p>
        {submitted ? (
          <p className="mt-7 min-h-11 flex items-center justify-center rounded-full bg-white/10 font-semibold">Thank you, you're on the list.</p>
        ) : (
          <form className="mt-7 grid gap-3 sm:grid-cols-[1fr_1.5fr_auto]" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
            <input aria-label="First Name" required name="firstName" placeholder="First Name" className="min-h-11 rounded-full border-0 px-5 text-charcoal" />
            <input aria-label="Email" required type="email" name="email" placeholder="Email" className="min-h-11 rounded-full border-0 px-5 text-charcoal" />
            <button type="submit" className="min-h-11 rounded-full bg-sky px-6 font-semibold">Subscribe</button>
          </form>
        )}
      </div>
    </section>
  )
}
