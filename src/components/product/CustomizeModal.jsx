import { useEffect, useRef, useState } from 'react'
import { ImageOff, Minus, Plus, X } from 'lucide-react'
import { formatNaira, lineTotal } from '../../utils/pricing.js'

export default function CustomizeModal({ product, open, onClose, onAdd }) {
  const dialogRef = useRef(null)
  const [size, setSize] = useState('')
  const [colour, setColour] = useState('')
  const [option, setOption] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!open) return
    setSize('')
    setColour(product?.colours?.[0]?.name || '')
    setOption(product?.options?.values?.length === 1 ? product.options.values[0].name : '')
    setQuantity(1)
    setFailed(false)
    const previous = document.activeElement
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll('button, input, select, [tabindex]:not([tabindex="-1"])')
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    window.setTimeout(() => dialogRef.current?.querySelector('button')?.focus(), 0)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', closeOnEscape)
      previous?.focus()
    }
  }, [open, product, onClose])

  if (!open || !product) return null

  const selectedColour = product.colours?.find((item) => item.name === colour)
  const selectedOption = product.options?.values?.find((item) => item.name === option)
  const image = selectedColour?.image || selectedOption?.image || product.image
  const missing = []
  if (product.sizes?.length && !size) missing.push('a size')
  if (product.colours?.length && !colour) missing.push('a colour')
  if (product.options?.values?.length > 1 && !option) missing.push('an option')
  const canAdd = missing.length === 0

  const add = () => {
    if (!canAdd) return
    onAdd({
      ...product,
      lineId: `${product.id}-${size}-${colour}-${option}-${Date.now()}`,
      size: size || null,
      colour: colour || null,
      option: option || null,
      quantity,
    })
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6" role="presentation">
      <button className="absolute inset-0 bg-ink/60" aria-label="Close customize dialog" onClick={onClose} />
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="customize-title"
        className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white sm:max-w-lg sm:rounded-3xl">
        <button onClick={onClose} className="absolute right-3 top-3 z-10 h-11 w-11 rounded-full bg-white/95 shadow grid place-items-center" aria-label="Close">
          <X size={22} />
        </button>
        <div className="mx-auto aspect-square max-h-[320px] w-full max-w-md bg-mist grid place-items-center overflow-hidden sm:mt-4 sm:rounded-2xl">
          {failed ? (
            <div className="h-full w-full bg-teal grid place-items-center text-white"><ImageOff size={40} /></div>
          ) : (
            <img src={image} alt="" className="h-full w-full object-cover" onError={() => setFailed(true)} />
          )}
        </div>
        <div className="px-5 pt-4">
          <h2 id="customize-title" className="font-display text-2xl font-bold text-charcoal">{product.name}</h2>
          <p className="mt-1 font-semibold text-teal">{formatNaira(product.price)}{product.unit ? ` ${product.unit}` : ''}</p>

          {product.sizes?.length > 0 && (
            <fieldset className="mt-5">
              <legend className="font-semibold text-charcoal">Size</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((value) => (
                  <button key={value} type="button" onClick={() => setSize(String(value))}
                    className={`h-11 min-w-11 rounded-full border px-3 ${size === String(value) ? 'border-teal bg-teal text-white' : 'border-mist text-charcoal'}`}>
                    {value}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-charcoal/60">Available sizes 36 to 42.</p>
            </fieldset>
          )}

          {product.colours?.length > 0 && (
            <fieldset className="mt-5">
              <legend className="font-semibold text-charcoal">Colour</legend>
              <div className="mt-2 flex flex-wrap gap-3">
                {product.colours.map((item) => (
                  <button key={item.name} type="button" aria-label={item.name} onClick={() => setColour(item.name)}
                    className={`h-11 w-11 rounded-full border-4 ${colour === item.name ? 'border-teal scale-105' : 'border-white ring-1 ring-mist'}`}
                    style={{ backgroundColor: item.hex }} />
                ))}
              </div>
              {colour && <p className="mt-2 text-sm font-medium text-teal">{colour}</p>}
              <p className="mt-1 text-xs text-charcoal/60">Photo colours may vary slightly.</p>
            </fieldset>
          )}

          {product.options && (
            <fieldset className="mt-5">
              <legend className="font-semibold text-charcoal">{product.options.label}</legend>
              {product.options.values.length >= 3 ? (
                <select value={option} onChange={(event) => setOption(event.target.value)}
                  className="mt-2 min-h-11 w-full rounded-xl border border-mist bg-white px-4">
                  <option value="">Choose an option</option>
                  {product.options.values.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
                </select>
              ) : (
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.options.values.map((item) => (
                    <button key={item.name} type="button" onClick={() => setOption(item.name)}
                      className={`min-h-11 rounded-full border px-4 ${option === item.name ? 'border-teal bg-teal text-white' : 'border-mist'}`}>
                      {item.name}
                    </button>
                  ))}
                </div>
              )}
              <p className="mt-2 text-xs text-charcoal/60">{product.options.hint}</p>
            </fieldset>
          )}

          <fieldset className="mt-5 mb-28">
            <legend className="font-semibold text-charcoal">Quantity</legend>
            <div className="mt-2 flex h-11 w-36 items-center rounded-full border border-mist">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                className="h-full w-12 grid place-items-center"><Minus size={18} /></button>
              <input aria-label="Quantity" type="number" min="1" value={quantity}
                onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
                className="h-full w-12 border-0 text-center" />
              <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)}
                className="h-full w-12 grid place-items-center"><Plus size={18} /></button>
            </div>
          </fieldset>
        </div>
        <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-mist bg-white px-5 py-3 sm:absolute sm:rounded-b-3xl">
          <p className="mb-1 text-xs text-charcoal/60">{canAdd ? 'Estimated total' : `Choose ${missing.join(' and ')}`}</p>
          <div className="flex items-center justify-between gap-3">
            <strong className="text-lg text-charcoal">Total {formatNaira(lineTotal(product.price, quantity))}</strong>
            <button type="button" disabled={!canAdd} onClick={add}
              className="min-h-11 rounded-full bg-teal px-6 font-semibold text-white disabled:cursor-not-allowed disabled:bg-charcoal/30">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
