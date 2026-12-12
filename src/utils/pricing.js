import promo from '../data/promo.js'
import { deliveryZones } from '../data/prices.js'

export function formatNaira(amount) {
  return `₦${Number(amount || 0).toLocaleString('en-NG')}`
}

export function lineTotal(price, quantity) {
  return Number(price || 0) * Math.max(1, Number(quantity || 1))
}

export function subtotal(items = []) {
  return items.reduce((sum, item) => sum + lineTotal(item.price, item.quantity), 0)
}

export function discount(subtotalAmount) {
  return Boolean(promo.active && subtotalAmount >= promo.thresholdNaira)
}

export function deliveryFee(zoneId, subtotalAmount) {
  const zone = deliveryZones.find((item) => item.id === zoneId)
  if (!zone || zone.fee === null) return null
  const discounted = discount(subtotalAmount)
  return discounted ? zone.fee * (1 - promo.deliveryPercentOff / 100) : zone.fee
}

export function total(subtotalAmount, zoneId) {
  const fee = deliveryFee(zoneId, subtotalAmount)
  return fee === null ? subtotalAmount : subtotalAmount + fee
}

export function buildWhatsAppMessage({ items = [], zoneId = '', customer = {} }) {
  const sub = subtotal(items)
  const zone = deliveryZones.find((item) => item.id === zoneId)
  const zoneName = zone?.name || ''
  const fee = deliveryFee(zoneId, sub)
  const productLines = items.map((item, index) => {
    const choices = [item.size ? `Size ${item.size}` : null, item.colour ? item.colour : null, item.option ? item.option : null]
      .filter(Boolean).join(', ')
    return `${index + 1}. ${item.name} | ${choices}${choices ? ' | ' : ''}x${item.quantity} | ${formatNaira(lineTotal(item.price, item.quantity))}`
  })

  const discountNote = discount(sub) ? '(50% off delivery)' : ''
  const deliveryLine = zoneId === 'international'
    ? 'Delivery (International): to be confirmed'
    : `Delivery (${zoneName}): ${fee === null ? 'to be confirmed' : formatNaira(fee)} ${discountNote}`
  const estimatedLine = zoneId === 'international'
    ? `Estimated Total: ${formatNaira(sub)} + delivery`
    : `Estimated Total: ${formatNaira(total(sub, zoneId))}`

  return [
    "Hello Keji Bags and More! I'd like to place an order:",
    '',
    ...productLines,
    '',
    `Subtotal: ${formatNaira(sub)}`,
    deliveryLine,
    estimatedLine,
    '',
    `Name: ${customer.fullName || ''}`,
    `Phone: ${customer.phone || ''}`,
    `Address: ${customer.address || ''}`,
    `Note: ${customer.note || ''}`,
  ].join('\n')
}

if (import.meta.env?.DEV) {
  const examples = [
    ['₦22,000 × 1 in Ibadan', lineTotal(22000, 1), deliveryFee('ibadan', 22000)],
    ['₦24,000 × 3 = ₦72,000 in Oyo State', lineTotal(24000, 3), deliveryFee('oyo', 72000)],
    ['International', 10000, deliveryFee('international', 10000)],
  ]
  console.table(examples)
}
