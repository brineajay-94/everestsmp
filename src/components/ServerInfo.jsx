import { useState, useMemo } from 'react'

const COLORS = {
  '0': '#000000', '1': '#0000AA', '2': '#00AA00', '3': '#00AAAA',
  '4': '#AA0000', '5': '#AA00AA', '6': '#FFAA00', '7': '#AAAAAA',
  '8': '#555555', '9': '#5555FF', 'a': '#55FF55', 'b': '#55FFFF',
  'c': '#FF5555', 'd': '#FF55FF', 'e': '#FFFF55', 'f': '#FFFFFF',
}

function motdToHtml(raw) {
  if (!raw) return ''
  let html = '', color = '#FFFFFF', bold = false
  const parts = raw.split(/§([0-9a-fklmnor])/g)
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 0) {
      let text = parts[i].replace(/</g, '&lt;').replace(/>/g, '&gt;')
      if (!text) continue
      let styles = `color:${color}`
      if (bold) styles += ';font-weight:bold'
      html += `<span style="${styles}">${text}</span>`
    } else {
      const code = parts[i]
      if (COLORS[code]) { color = COLORS[code]; bold = false }
      else if (code === 'l') bold = true
      else if (code === 'r') { color = '#FFFFFF'; bold = false }
    }
  }
  return html
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }
  return (
    <button className={`copy-btn ${copied ? 'copied' : ''}`} onClick={handleCopy}>
      {copied ? (
        <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> Copied!</>
      ) : (
        <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy Address</>
      )}
    </button>
  )
}

function InfoRow({ icon, label, children }) {
  return (
    <div className="info-row">
      <span className="info-label">
        <span className="info-icon" dangerouslySetInnerHTML={{ __html: icon }} />
        {label}
      </span>
      <span className="info-value">{children}</span>
    </div>
  )
}

export default function ServerInfo({ server }) {
  if (!server) return null

  const motdHtml = useMemo(() => motdToHtml(server.motd), [server.motd])

  return (
    <div className="col">
      <div className="card">
        <div className="card-header">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><circle cx="6" cy="6" r="1"/><circle cx="6" cy="18" r="1"/></svg>
          Server Information
        </div>
        <div className="card-body">
          <InfoRow icon='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>' label="Status">
            <span className={`status-badge ${server.runState === 'Online' ? 'badge-online' : server.runState === 'Starting' ? 'badge-starting' : 'badge-offline'}`}>
              <span className={`state-dot ${server.runState === 'Online' ? 'dot-online' : ''}`} />
              {server.runState || (server.online ? 'Online' : 'Offline')}
            </span>
          </InfoRow>
          <InfoRow icon='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>' label="Server Address">
            <code>{server.address}:{server.port}</code>
          </InfoRow>
          {server.version && (
            <InfoRow icon='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>' label="Version">
              <code>{server.version}</code>
            </InfoRow>
          )}
          {server.motd && (
            <div className="desc-section">
              <div className="desc-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
              </div>
              <div className="desc-text" dangerouslySetInnerHTML={{ __html: motdHtml }} />
            </div>
          )}
          <p className="update-note">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
            Updates every 30s
          </p>
        </div>
        <div className="card-footer">
          <CopyButton text={`${server.address}:${server.port}`} />
        </div>
      </div>
    </div>
  )
}
