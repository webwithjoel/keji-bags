import { pageCopy } from '../../data/content.js'

export default function StatStrip() {
  return (
    <section className="border-b border-mist bg-white">
      <div className="mx-auto max-w-7xl overflow-x-auto">
        <div className="grid grid-flow-col auto-cols-[70%] sm:auto-cols-fr sm:grid-flow-row sm:grid-cols-4 px-4 sm:px-6">
          {pageCopy.stats.map((stat) => (
            <div key={stat} className="min-h-20 px-4 flex items-center justify-center text-center border-r border-mist last:border-r-0 text-sm font-semibold text-charcoal">
              {stat}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
