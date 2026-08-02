import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'

const links = [
  { to: '/', label: 'Home', icon: 'fa-home' },
  { to: '/about', label: 'About', icon: 'fa-user' },
  { to: '/videos', label: 'Videos', icon: 'fa-film' },
  { to: '/apply', label: 'Apply', icon: 'fa-file-alt' },
]

export default function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [location])

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner">
        <Link to="/" className="nav-brand">Everest<span className="accent">SMP</span></Link>
        <div className="nav-right-wrap">
          <div className={`nav-menu${open ? ' open' : ''}`}>
            {links.map(l => (
              <Link key={l.to} to={l.to} className={`nav-link${location.pathname === l.to ? ' active' : ''}`}>
                <i className={`fas ${l.icon}`}></i> {l.label}
              </Link>
            ))}
            <a href="https://discord.gg/everestsmp" target="_blank" className="nav-cta" rel="noreferrer">
              <i className="fab fa-discord"></i> Join Discord
            </a>
          </div>
          <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>
  )
}
