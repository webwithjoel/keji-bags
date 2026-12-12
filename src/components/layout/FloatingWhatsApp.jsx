import { MessageCircle } from 'lucide-react'
import { business } from '../../data/content.js'

export default function FloatingWhatsApp() {
  return (
    <a href={business.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Order on WhatsApp"
      className="fixed z-30 bottom-[max(20px,env(safe-area-inset-bottom))] right-4 h-14 w-14 rounded-full bg-[#25D366] text-white shadow-xl grid place-items-center">
      <MessageCircle size={27} />
    </a>
  )
}
