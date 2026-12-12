import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext(null)
const CART_KEY = 'keji-cart'
const CHECKOUT_KEY = 'keji-checkout'

function readJson(key, fallback) {
  try {
    const value = window.localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage may be unavailable in private or restricted browsing modes.
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => readJson(CART_KEY, []))
  const [checkout, setCheckout] = useState(() => readJson(CHECKOUT_KEY, {
    fullName: '', phone: '', zoneId: '', address: '', note: '',
  }))

  useEffect(() => writeJson(CART_KEY, cart), [cart])
  useEffect(() => writeJson(CHECKOUT_KEY, checkout), [checkout])

  const addItem = (item) => setCart((items) => [...items, item])
  const updateQuantity = (lineId, quantity) => setCart((items) => items.map((item) =>
    item.lineId === lineId ? { ...item, quantity: Math.max(1, quantity) } : item,
  ))
  const removeItem = (lineId) => setCart((items) => items.filter((item) => item.lineId !== lineId))
  const clearCart = () => setCart([])

  return (
    <CartContext.Provider value={{ cart, checkout, setCheckout, addItem, updateQuantity, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
