import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HighlightSection from './components/HighlightSection'
import ProductGrid from './components/ProductGrid'
import About from './components/About'
import Footer from './components/Footer'
import Checkout from './pages/Checkout'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Terms from './pages/Terms'
import NewArrivalsPage from './pages/NewArrivalsPage'
import Contact from './pages/Contact'
import ScrollToTop from './components/ScrollToTop'

function Home() {
  return (
    <>
      <Hero />
      <HighlightSection />
      <ProductGrid />
      <About />
    </>
  )
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app-container">
        <Navbar />
        <main style={{ minHeight: '80vh' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/new-arrivals" element={<NewArrivalsPage />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
