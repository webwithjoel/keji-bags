import { deliveryZones } from '../../data/prices.js'
import promo from '../../data/promo.js'

export default function CheckoutForm({ values, setValues, onSubmit, subtotalAmount, onBack }) {
  const setField = (field) => (event) => setValues((current) => ({ ...current, [field]: event.target.value }))
  const missing = []
  if (!values.fullName.trim()) missing.push('Full name')
  if (!values.phone.trim()) missing.push('WhatsApp number')
  if (!values.zoneId) missing.push('Delivery zone')
  if (!values.address.trim()) missing.push('Delivery address')
  const submit = (event) => {
    event.preventDefault()
    if (missing.length === 0) onSubmit()
  }

  return (
    <form onSubmit={submit} className="px-5 pb-6">
      <div className="grid gap-4">
        <label className="text-sm font-semibold text-charcoal">
          Full name
          <input value={values.fullName} onChange={setField('fullName')} required className="mt-1 min-h-11 w-full rounded-xl border border-mist px-4" />
        </label>
        <label className="text-sm font-semibold text-charcoal">
          WhatsApp number
          <input value={values.phone} onChange={setField('phone')} required inputMode="tel" className="mt-1 min-h-11 w-full rounded-xl border border-mist px-4" />
        </label>
        <label className="text-sm font-semibold text-charcoal">
          Delivery zone
          <select value={values.zoneId} onChange={setField('zoneId')} required className="mt-1 min-h-11 w-full rounded-xl border border-mist bg-white px-4">
            <option value="">Choose a zone</option>
            {deliveryZones.map((zone) => <option key={zone.id} value={zone.id}>{zone.name}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-charcoal">
          Delivery address
          <textarea value={values.address} onChange={setField('address')} required rows="3" className="mt-1 w-full resize-none rounded-xl border border-mist px-4 py-3" />
        </label>
        <label className="text-sm font-semibold text-charcoal">
          Note (optional)
          <textarea value={values.note} onChange={setField('note')} rows="2" className="mt-1 w-full resize-none rounded-xl border border-mist px-4 py-3" />
        </label>
      </div>
      {missing.length > 0 && <p className="mt-3 text-xs text-charcoal/60">Required: {missing.join(', ')}</p>}
      {promo.active && subtotalAmount >= promo.thresholdNaira && (
        <p className="mt-3 rounded-xl bg-mist px-4 py-3 text-sm font-semibold text-teal">50% off delivery unlocked</p>
      )}
      <div className="mt-5 flex gap-3">
        <button type="button" onClick={onBack} className="min-h-11 flex-1 rounded-full border border-teal text-teal font-semibold">Back</button>
        <button type="submit" disabled={missing.length > 0} className="min-h-11 flex-[2] rounded-full bg-teal text-white font-semibold disabled:bg-charcoal/30">
          Send order on WhatsApp
        </button>
      </div>
    </form>
  )
}
