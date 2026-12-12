import { useEffect, useRef, useState } from 'react'
import { ImageOff, Minus, Plus, Trash2, X } from 'lucide-react'
import { useCart } from '../../context/CartContext.jsx'
import { deliveryZones } from '../../data/prices.js'
import promo from '../../data/promo.js'
import { buildWhatsAppMessage, deliveryFee, formatNaira, lineTotal, subtotal, total } from '../../utils/pricing.js'
import { business } from '../../data/content.js'
import CheckoutForm from './CheckoutForm.jsx'
import ThankYou from './ThankYou.jsx'

export default function CartDrawer({ open, onClose }) {
  const { cart, checkout, setCheckout, updateQuantity, removeItem, clearCart } = useCart()
  const [step, setStep] = useState('cart')
  const [thankYou, setThankYou] = useState(false)
  const [messageUrl, setMessageUrl] = useState('')
  const drawerRef = useRef(null)
  const sub = subtotal(cart)
  const unlocked = promo.active && sub >= promo.thresholdNaira
  const remaining = Math.max(0, promo.thresholdNaira - sub)

  useEffect(() => {
    if (!open) return
    setStep('cart')
    setThankYou(false)
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open, onClose])

  if (!open) return null

  const zone = deliveryZones.find((item) => item.id === checkout.zoneId)
  const originalFee = zone?.fee
  const fee = deliveryFee(checkout.zoneId, sub)
  const sendOrder = () => {
    const message = buildWhatsAppMessage({ items: cart, zoneId: checkout.zoneId, customer: checkout })
    const url = `${business.whatsappUrl}?text=${encodeURIComponent(message)}`
    setMessageUrl(url)
    setThankYou(true)
    window.setTimeout(() => {
      window.location.href = url
      clearCart()
    }, 2500)
  }

  return (
    <div className="fixed inset-0 z-[70]">
      <button className="absolute inset-0 bg-ink/55" aria-label="Close cart" onClick={onClose} />
      <aside ref={drawerRef} className="absolute inset-x-0 bottom-0 max-h-[92vh] overflow-y-auto rounded-t-3xl bg-white sm:inset-y-0 sm:left-auto sm:right-0 sm:max-h-none sm:w-[440px] sm:rounded-none"
        role="dialog" aria-modal="true" aria-label="Shopping cart">
        {thankYou ? (
          <ThankYou onOpenWhatsApp={() => { clearCart(); window.location.href = messageUrl }} />
        ) : (
          <>
            <div className="sticky top-0 z-10 flex min-h-16 items-center justify-between border-b border-mist bg-white px-5">
              <h2 className="font-display text-2xl font-bold text-charcoal">{step === 'cart' ? 'Your cart' : 'Checkout'}</h2>
              <button onClick={onClose} className="h-11 w-11 grid place-items-center rounded-full bg-mist" aria-label="Close cart"><X size={22} /></button>
            </div>
            {step === 'cart' ? (
              <>
                {cart.length === 0 ? (
                  <div className="grid min-h-[55vh] place-items-center px-6 text-center">
                    <div>
                      <p className="font-display text-xl font-bold">Your cart is empty</p>
                      <button onClick={onClose} className="mt-5 min-h-11 rounded-full bg-teal px-6 font-semibold text-white">Keep shopping</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="divide-y divide-mist">
                      {cart.map((item) => (
                        <CartLine key={item.lineId} item={item} onQuantity={updateQuantity} onRemove={removeItem} />
                      ))}
                    </div>
                    <div className="mx-5 mt-4">
                      <div className="h-2 overflow-hidden rounded-full bg-mist">
                        <div className="h-full rounded-full bg-sky" style={{ width: `${Math.min(100, sub / promo.thresholdNaira * 100)}%` }} />
                      </div>
                      <p className="mt-2 text-sm font-semibold text-charcoal">
                        {unlocked ? '50% off delivery unlocked' : `Spend ${formatNaira(remaining)} more to unlock 50% off delivery`}
                      </p>
                    </div>
                    <CartTotals sub={sub} zone={zone} fee={fee} originalFee={originalFee} />
                    <div className="sticky bottom-0 border-t border-mist bg-white p-4">
                      <button onClick={() => setStep('checkout')} className="min-h-11 w-full rounded-full bg-teal font-semibold text-white">Checkout</button>
                    </div>
                  </>
                )}
              </>
            ) : (
              <CheckoutForm values={checkout} setValues={setCheckout} onSubmit={sendOrder} subtotalAmount={sub} onBack={() => setStep('cart')} />
            )}
          </>
        )}
      </aside>
    </div>
  )
}

function CartLine({ item, onQuantity, onRemove }) {
  const [failed, setFailed] = useState(false)
  const selectedColour = item.colours?.find((value) => value.name === item.colour)
  const selectedOption = item.options?.values?.find((value) => value.name === item.option)
  const image = selectedColour?.image || selectedOption?.image || item.image
  const choices = [item.size ? `Size ${item.size}` : null, item.colour, item.option].filter(Boolean).join(' · ')

  return (
    <div className="flex gap-3 px-5 py-4">
      <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-mist grid place-items-center">
        {failed ? <div className="h-full w-full bg-teal grid place-items-center text-white"><ImageOff size={22} /></div> :
          <img src={image} alt="" className="h-full w-full object-cover" onError={() => setFailed(true)} />}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-charcoal">{item.name}</h3>
            {choices && <p className="mt-1 text-xs text-charcoal/60">{choices}</p>}
          </div>
          <button onClick={() => onRemove(item.lineId)} className="h-11 w-11 shrink-0 grid place-items-center text-charcoal/60" aria-label={`Remove ${item.name}`}><Trash2 size={18} /></button>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <div className="flex h-11 items-center rounded-full border border-mist">
            <button onClick={() => onQuantity(item.lineId, item.quantity - 1)} className="h-full w-10 grid place-items-center" aria-label="Decrease quantity"><Minus size={15} /></button>
            <span className="w-8 text-center text-sm">{item.quantity}</span>
            <button onClick={() => onQuantity(item.lineId, item.quantity + 1)} className="h-full w-10 grid place-items-center" aria-label="Increase quantity"><Plus size={15} /></button>
          </div>
          <strong className="text-sm text-charcoal">{formatNaira(lineTotal(item.price, item.quantity))}</strong>
        </div>
      </div>
    </div>
  )
}

function CartTotals({ sub, zone, fee, originalFee }) {
  const discounted = unlockedDelivery(sub)
  return (
    <div className="mx-5 my-5 rounded-2xl bg-mist p-4">
      <div className="flex justify-between text-sm"><span>Subtotal</span><strong>{formatNaira(sub)}</strong></div>
      <div className="mt-3 flex justify-between text-sm">
        <span>Delivery{zone ? ` (${zone.name})` : ''}</span>
        {zone?.id === 'international' ? (
          <strong>To be confirmed</strong>
        ) : (
          <strong>
            {discounted && originalFee ? <span className="mr-2 text-charcoal/40 line-through">{formatNaira(originalFee)}</span> : null}
            {fee === null ? 'Choose zone' : formatNaira(fee)}
          </strong>
        )}
      </div>
      <div className="mt-4 flex justify-between border-t border-charcoal/10 pt-4 font-semibold">
        <span>Estimated Total</span>
        <strong>{zone?.id === 'international' ? `${formatNaira(sub)} + delivery` : formatNaira(total(sub, zone?.id))}</strong>
      </div>
    </div>
  )
}

function unlockedDelivery(subtotalAmount) {
  return promo.active && subtotalAmount >= promo.thresholdNaira
}
