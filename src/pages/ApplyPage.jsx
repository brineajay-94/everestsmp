import { useState } from 'react'

const WEBHOOK = 'https://discord.com/api/webhooks/1532426128403468329/mUzvZz8-0YN9g3O89lb7oCnhHCGJgbscIEIk3ostpUh2gm4fDpekdpBbEUGCKT-chMZx'
const ROLE_ID = '1532418872043503787'

export default function ApplyPage() {
  const [form, setForm] = useState({ name: '', discord: '', gamertag: '', age: '18+', reason: '' })
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const res = await fetch(WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: `<@&${ROLE_ID}>`,
          embeds: [{
            title: '🏔️ New Everest SMP Application',
            color: 0xDC2626,
            fields: [
              { name: '👤 Name', value: form.name || '—', inline: true },
              { name: '🏷️ Minecraft Username', value: form.gamertag || '—', inline: true },
              { name: '💬 Discord', value: form.discord || '—', inline: true },
              { name: '📅 Age', value: form.age, inline: true },
              { name: '📝 Why join?', value: form.reason || '—', inline: false },
            ],
            timestamp: new Date().toISOString(),
          }]
        }),
      })
      if (res.ok) {
        setDone(true)
        setForm({ name: '', discord: '', gamertag: '', age: '18+', reason: '' })
      } else {
        alert('Failed to submit. Try again.')
      }
    } catch {
      alert('Network error. Try again.')
    }
    setSubmitting(false)
  }

  if (done) {
    return (
      <section className="page">
        <div className="container">
          <div className="apply-form glass" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
            <i className="fas fa-check-circle" style={{ fontSize: '3rem', color: '#22C55E', marginBottom: '1rem' }}></i>
            <h2 style={{ marginBottom: '0.5rem' }}>Application Submitted! 🎉</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>We'll review your application and get back to you soon.</p>
            <button className="btn btn-youtube" onClick={() => setDone(false)} style={{ border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
              <i className="fas fa-redo"></i> Submit Another
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="page">
      <div className="container">
        <div className="page-header">
          <h1>Apply to <span className="accent">Join</span></h1>
          <p className="page-subtitle">Fill in the form and we'll whitelist you soon</p>
        </div>

        <form className="apply-form glass" onSubmit={handleSubmit}>
          <h3><i className="fas fa-mountain"></i> Everest SMP Application</h3>
          <p className="form-desc">Join our friendly Nepali Minecraft community.</p>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" value={form.name} onChange={set('name')} placeholder="Your full name" required />
          </div>
          <div className="form-group">
            <label>Discord ID</label>
            <input type="text" value={form.discord} onChange={set('discord')} placeholder="e.g. username#1234" required />
          </div>
          <div className="form-group">
            <label>Minecraft Username (GamerTag)</label>
            <input type="text" value={form.gamertag} onChange={set('gamertag')} placeholder="Your Minecraft username" required />
          </div>
          <div className="form-group">
            <label>Age</label>
            <select value={form.age} onChange={set('age')}>
              <option>18+</option>
              <option>-18</option>
            </select>
          </div>
          <div className="form-group">
            <label>Why do you want to join?</label>
            <input type="text" value={form.reason} onChange={set('reason')} placeholder="Tell us a little about yourself" required />
          </div>
          <button type="submit" className="btn btn-submit" disabled={submitting}>
            <i className="fas fa-paper-plane"></i> {submitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </form>
      </div>
    </section>
  )
}
