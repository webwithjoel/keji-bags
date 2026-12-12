import { useCallback, useState } from 'react'
import AnnouncementBar from './components/layout/AnnouncementBar.jsx'
import Header from './components/layout/Header.jsx'
import MenuDrawer from './components/layout/MenuDrawer.jsx'
import Footer from './components/layout/Footer.jsx'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp.jsx'
import Hero from './components/sections/Hero.jsx'
import StatStrip from './components/sections/StatStrip.jsx'
import CategoryCards from './components/sections/CategoryCards.jsx'
import DeliveryBanner from './components/sections/DeliveryBanner.jsx'
import Featured from './components/sections/Featured.jsx'
import Reviews from './components/sections/Reviews.jsx'
import About from './components/sections/About.jsx'
import NewsletterCTA from './components/sections/NewsletterCTA.jsx'
import CustomizeModal from './components/product/CustomizeModal.jsx'
import CategoryPanel from './components/product/CategoryPanel.jsx'
import CartDrawer from './components/cart/CartDrawer.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { useCart } from './context/CartContextValue.js'

function AppContent() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const { cart, addItem } = useCart()
  const closeCustomize = useCallback(() => setSelectedProduct(null), [])
  const closeCategory = useCallback(() => setSelectedCategory(null), [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  return (
    <div className="min-h-screen overflow-x-hidden">
      <AnnouncementBar />
      <Header onMenu={() => setMenuOpen(true)} onCart={() => setCartOpen(true)} count={cart.reduce((sum, item) => sum + item.quantity, 0)} />
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero />
        <StatStrip />
        <CategoryCards onCategory={setSelectedCategory} />
        <DeliveryBanner />
        <Featured onCustomize={setSelectedProduct} />
        <Reviews />
        <About />
        <NewsletterCTA />
      </main>
      <Footer />
      {!cartOpen && !selectedProduct && <FloatingWhatsApp />}
      <CustomizeModal
        key={selectedProduct?.id || 'closed'}
        product={selectedProduct}
        open={Boolean(selectedProduct)}
        onClose={closeCustomize}
        onAdd={(item) => { addItem(item); setSelectedProduct(null); setCartOpen(true) }}
      />
      <CategoryPanel
        category={selectedCategory}
        open={Boolean(selectedCategory)}
        onClose={closeCategory}
        onCustomize={(product) => { setSelectedCategory(null); setSelectedProduct(product) }}
      />
      <CartDrawer key={cartOpen ? 'cart-open' : 'cart-closed'} open={cartOpen} onClose={closeCart} />
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  )
}
