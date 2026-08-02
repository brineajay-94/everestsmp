import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import VideosPage from './pages/VideosPage'
import ApplyPage from './pages/ApplyPage'

function PageTransition({ children }) {
  const location = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])
  return (
    <div key={location.pathname} className="page-transition">
      {children}
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <div className="app-bg"></div>
        <div className="snowflakes">
          {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} className="snowflake" style={{
              left: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 4}px`, height: `${2 + Math.random() * 4}px`,
              animationDuration: `${10 + Math.random() * 15}s`,
              animationDelay: `${Math.random() * 10}s`,
              opacity: 0.2 + Math.random() * 0.4,
            }}></div>
          ))}
        </div>
        <Navbar />
        <div className="content">
          <Routes>
            <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
            <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
            <Route path="/videos" element={<PageTransition><VideosPage /></PageTransition>} />
            <Route path="/apply" element={<PageTransition><ApplyPage /></PageTransition>} />
          </Routes>
          <Footer />
        </div>
        <ScrollToTop />
      </div>
    </BrowserRouter>
  )
}
