import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LuMenu as Menu, LuX as X } from 'react-icons/lu'
import './App.css'
import './layout-fixes.css'
import AccredianEdgePage from './pages/AccredianEdgePage'
import CatPage from './pages/CatPage'
import ClientsPage from './pages/ClientsPage'
import ContactPage from './pages/ContactPage'
import FaqsPage from './pages/FaqsPage'
import HomePage from './pages/HomePage'
import HowItWorksPage from './pages/HowItWorksPage'
import StatsPage from './pages/StatsPage'
import TestimonialsPage from './pages/TestimonialsPage'

function App() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const page = location.pathname === '/' ? '/home' : location.pathname

  const renderPage = () => {
    switch (page) {
      case '/stats':
        return <StatsPage />
      case '/clients':
        return <ClientsPage />
      case '/accredian-edge':
        return <AccredianEdgePage />
      case '/cat':
        return <CatPage />
      case '/how-it-works':
        return <HowItWorksPage />
      case '/faqs':
        return <FaqsPage />
      case '/testimonials':
        return <TestimonialsPage />
      case '/contact':
        return <ContactPage />
      case '/home':
      default:
        return <HomePage />
    }
  }

  return (
    <main className={`route${page.replaceAll('/', '-')}`}>
      <header className="nav">
        <Link className="brand" to="/home" aria-label="Accredian home"><span className="brand-mark">a</span><span>accredian<span className="brand-dot">.</span></span></Link>
        <nav className={open ? 'links open' : 'links'}>
          <Link to="/home" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/stats" onClick={() => setOpen(false)}>Stats</Link>
          <Link to="/clients" onClick={() => setOpen(false)}>Clients</Link>
          <Link to="/accredian-edge" onClick={() => setOpen(false)}>Accredian Edge</Link>
          <Link to="/cat" onClick={() => setOpen(false)}>CAT</Link>
          <Link to="/how-it-works" onClick={() => setOpen(false)}>How It Works</Link>
          <Link to="/faqs" onClick={() => setOpen(false)}>FAQs</Link>
          <Link to="/testimonials" onClick={() => setOpen(false)}>Testimonials</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </nav>
        <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </header>

      {renderPage()}

      <footer>
        <Link className="brand" to="/home"><span className="brand-mark">a</span><span>accredian<span className="brand-dot">.</span></span></Link>
        <p>Building the capabilities of tomorrow.</p>
        <span>© 2026 Accredian. All rights reserved.</span>
      </footer>
    </main>
  )
}

export default App
