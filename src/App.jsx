import { useState } from 'react'
import AnnouncementBar from './components/layout/AnnouncementBar.jsx'
import Header from './components/layout/Header.jsx'
import MenuDrawer from './components/layout/MenuDrawer.jsx'
import Footer from './components/layout/Footer.jsx'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp.jsx'
import Hero from './components/sections/Hero.jsx'
import StatStrip from './components/sections/StatStrip.jsx'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen overflow-x-hidden">
      <AnnouncementBar />
      <Header onMenu={() => setMenuOpen(true)} onCart={() => {}} />
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero />
        <StatStrip />
        <div id="categories" className="h-16" />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
