export default function ThankYou({ onOpenWhatsApp }) {
  return (
    <div className="grid min-h-[70vh] place-items-center px-6 text-center">
      <div>
        <div className="mx-auto h-16 w-16 rounded-full bg-mist text-3xl grid place-items-center">✓</div>
        <h2 className="mt-5 font-display text-3xl font-bold text-charcoal">Thank you!</h2>
        <p className="mt-2 text-sm text-charcoal/70">Opening WhatsApp to send your order.</p>
        <button type="button" onClick={onOpenWhatsApp} className="mt-6 min-h-11 rounded-full bg-[#25D366] px-6 font-semibold text-white">
          Open WhatsApp now
        </button>
      </div>
    </div>
  )
}
