import { useEffect, useState } from 'react'
import { fetchServerStatus, SERVER_CONFIG } from './api'
import ServerInfo from './components/ServerInfo'
import PlayerList from './components/PlayerList'
import WhitelistForm from './components/WhitelistForm'
import Footer from './components/Footer'
import './index.css'

function Snowflakes() {
  return (
    <div className="snowflakes">
      {Array.from({ length: 15 }, (_, i) => (
        <div key={i} className="snowflake" />
      ))}
    </div>
  )
}

export default function App() {
  const [server, setServer] = useState(null)
  const [error, setError] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let mounted = true
    async function load() {
      const result = await fetchServerStatus()
      if (!mounted) return
      if (!result) setError('Could not reach server')
      else setServer(result)
    }
    load()
    const interval = setInterval(load, 30000)
    return () => { mounted = false; clearInterval(interval) }
  }, [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${SERVER_CONFIG.address}:${SERVER_CONFIG.port}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  return (
    <div className="app-background">
      <div className="app-bg" />
      <Snowflakes />
      <div className="mountains">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path d="M0,224 C240,160 320,96 480,128 C640,160 720,64 880,96 C1040,128 1120,192 1440,128 L1440,320 L0,320Z" fill="url(#mountGrad)" />
          <path d="M0,256 C160,192 240,128 400,160 C560,192 640,96 800,128 C960,160 1040,224 1280,160 L1440,192 L1440,320 L0,320Z" fill="url(#mountGrad2)" opacity="0.6" />
          <defs>
            <linearGradient id="mountGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0" />
              <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="mountGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <section className="hero">
        <h1 className="hero-title">EVEREST SMP</h1>
        <p className="hero-subtitle">Nepal's Ultimate Minecraft Survival Experience</p>

        <div className="hero-status">
          <div className="hero-status-item">
            <span className="hero-status-label">Status</span>
            <span className={`hero-status-value ${server ? (server.runState === 'Online' ? 'online' : server.runState === 'Starting' ? 'starting' : 'offline') : ''}`}>
              {server ? server.runState : '...'}
            </span>
          </div>
          <div className="hero-status-item">
            <span className="hero-status-label">Players</span>
            <span className="hero-status-value">
              {server ? `${server.playerCount}/${server.maxPlayers}` : '...'}
            </span>
          </div>
          <div className="hero-status-item">
            <span className="hero-status-label">Version</span>
            <span className="hero-status-value primary">
              {server ? (server.online ? (server.version || 'Unknown') : '--') : '...'}
            </span>
          </div>
          <div className="hero-status-item">
            <span className="hero-status-label">IP</span>
            <span className="hero-status-value primary mono">{SERVER_CONFIG.address}</span>
          </div>
        </div>

        <div className="hero-buttons">
          <button className="btn-primary" onClick={handleCopy}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>
            {copied ? 'Copied!' : 'Copy IP'}
          </button>
          <a href={SERVER_CONFIG.renewUrl} className="btn-accent">
            <span className="btn-renew-dot" />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
            Renew / Start Server
          </a>
          <a href="/everest.png" download="everest.png" className="btn-secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download Logo
          </a>
        </div>

        <div className="scroll-indicator">
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="1" width="14" height="22" rx="7"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>
        </div>
      </section>

      <div className="container">
        {error && (
          <div className="error-banner">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <span>{error}</span>
          </div>
        )}

        {server && (
          <>
            <div className="row">
              <ServerInfo server={server} />
              <PlayerList server={server} />
            </div>
            <WhitelistForm />
          </>
        )}

        <div className="bottom-logo">
          <img src="/everest.png" alt="Everest SMP" className="bottom-logo-img" />
        </div>
        <Footer />
      </div>
    </div>
  )
}
