import { useState, useEffect } from 'react'

const WORKER_URL = 'https://everest-api.ajaykafle254.workers.dev/status'
const REFRESH_MS = 30000

export default function App() {
  const [status, setStatus] = useState(null)
  const [lastChecked, setLastChecked] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let alive = true
    const load = async () => {
      try {
        const res = await fetch(WORKER_URL)
        const json = await res.json()
        if (alive) {
          setStatus(json)
          setLastChecked(new Date())
        }
      } catch {
        if (alive) setStatus({ ok: true, online: false, error: 'fetch failed' })
      }
    }
    load()
    const t = setInterval(load, REFRESH_MS)
    return () => { alive = false; clearInterval(t) }
  }, [])

  const online = !!status?.online

  const copyIp = () => {
    if (status?.host) {
      navigator.clipboard?.writeText(status.host)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="page">
      <div className="bg"></div>
      <main className="card">
        <header className="header">
          <div className={`dot ${status ? (online ? 'online' : 'offline') : 'loading'}`}></div>
          <h1>Everest SMP</h1>
          <span className={`badge ${status ? (online ? 'up' : 'down') : ''}`}>
            {status ? (online ? 'ONLINE' : 'OFFLINE') : 'CHECKING…'}
          </span>
        </header>

        {status?.motd && <p className="motd">{status.motd}</p>}

        {status && (
          <div className="grid">
            <div className="cell">
              <span className="icon" style={{ color: '#22C55E' }}>👥</span>
              <div>
                <div className="value">
                  {status.players?.online ?? '—'}<span className="sub"> / {status.players?.max ?? '—'}</span>
                </div>
                <div className="label">Players</div>
              </div>
            </div>
            <div className="cell">
              <span className="icon" style={{ color: '#F59E0B' }}>🧱</span>
              <div>
                <div className="value small">{status.version || '—'}</div>
                <div className="label">Version</div>
              </div>
            </div>
            <div className="cell ip">
              <span className="icon" style={{ color: '#5865F2' }}>🖥️</span>
              <div>
                <div className="value small">{status.host || '—'}</div>
                <div className="label">Server IP <button className="copy" onClick={copyIp}>{copied ? '✓ Copied' : '⧉ Copy'}</button></div>
              </div>
            </div>
          </div>
        )}

        {!status && <div className="loading"><div className="spinner"></div></div>}

        <footer className="footer">
          <span className="pulse"></span>
          {lastChecked
            ? <>Live · updated {lastChecked.toLocaleTimeString()} · refreshes every {REFRESH_MS / 1000}s</>
            : 'Contacting server…'}
        </footer>
      </main>
    </div>
  )
}
