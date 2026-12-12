import { Truck } from 'lucide-react'
import promo from '../../data/promo.js'

export default function DeliveryBanner() {
  if (!promo.active) return null
  return (
    <div className="mx-4 mb-10 min-h-16 sm:mx-auto sm:max-w-7xl sm:px-6">
      <div className="min-h-16 rounded-2xl bg-sky px-4 py-3 flex items-center gap-3 text-white">
        <Truck size={26} className="shrink-0" />
        <p className="text-sm sm:text-base font-semibold">50% off your delivery on any order of ₦60,000 and above</p>
      </div>
    </div>
  )
}
