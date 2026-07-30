import { useState } from 'react'

const WEBHOOK = 'https://discord.com/api/webhooks/1531671946520170720/-bF_y79PiPIvfCxDxQXj2ZoeLlmRuk38lPNfpjqC9nfWPiC3X8nVaMN76k6UFsABFL69'

export default function WhitelistForm() {
  const [username, setUsername] = useState('')
  const [edition, setEdition] = useState('java')
  const [discord, setDiscord] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!username.trim()) return
    setSubmitting(true)
    setError('')

    const embed = {
      embeds: [{
        title: 'Whitelist Request',
        color: 0x0EA5E9,
        fields: [
          { name: 'Username', value: username.trim(), inline: true },
          { name: 'Edition', value: edition === 'java' ? 'Java Edition' : 'Bedrock Edition', inline: true },
          { name: 'Discord', value: discord.trim() || 'Not provided', inline: false },
        ],
        timestamp: new Date().toISOString(),
        footer: { text: 'Everest SMP' },
      }],
    }

    try {
      const res = await fetch(WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(embed),
      })
      if (!res.ok) throw new Error('Failed')
      setDone(true)
    } catch {
      setError('Failed to submit. Try again later.')
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <div className="card whitelist-card">
        <div className="card-body" style={{ textAlign: 'center', padding: '2rem' }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          <h3 style={{ margin: '1rem 0 0.5rem', color: 'var(--text-primary)' }}>Request Sent!</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>An admin will review your request shortly.</p>
          <button className="copy-btn" style={{ marginTop: '1rem', width: 'auto', padding: '0.5rem 1.5rem' }} onClick={() => setDone(false)}>
            Submit Another
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="card whitelist-card">
      <div className="card-header">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>
        Request Whitelist
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit} className="whitelist-form">
          <div className="form-group">
            <label className="form-label">Minecraft Username *</label>
            <input
              className="form-input"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Edition</label>
            <div className="form-editions">
              <label className={`edition-option ${edition === 'java' ? 'active' : ''}`}>
                <input type="radio" name="edition" value="java" checked={edition === 'java'} onChange={() => setEdition('java')} />
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                Java Edition
              </label>
              <label className={`edition-option ${edition === 'bedrock' ? 'active' : ''}`}>
                <input type="radio" name="edition" value="bedrock" checked={edition === 'bedrock'} onChange={() => setEdition('bedrock')} />
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
                Bedrock Edition
              </label>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Discord Username <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span></label>
            <input
              className="form-input"
              type="text"
              placeholder="user#0000"
              value={discord}
              onChange={e => setDiscord(e.target.value)}
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button className="btn-renew" type="submit" disabled={submitting} style={{ marginTop: '0.5rem' }}>
            {submitting ? 'Sending...' : 'Submit Request'}
          </button>
        </form>
      </div>
    </div>
  )
}
