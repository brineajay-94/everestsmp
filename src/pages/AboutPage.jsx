const rules = [
  { icon: 'fa-heart', text: 'Be respectful to all players. No harassment, hate speech, or toxicity.' },
  { icon: 'fa-bomb', text: 'No griefing or stealing. Respect builds and items that aren\'t yours.' },
  { icon: 'fa-robot', text: 'No hacking, X-ray, or unfair mods. Play fair, keep it fun.' },
  { icon: 'fa-comments', text: 'Keep chat friendly. No spam, no begging, no advertising.' },
  { icon: 'fa-map', text: 'Build responsibly. Don\'t claim land you don\'t need.' },
  { icon: 'fa-shield-alt', text: 'Report issues to staff. We\'re here to help keep things fair.' },
]

const details = [
  { label: 'Edition', value: 'Java Edition' },
  { label: 'Version', value: 'Paper 1.21+ (latest)' },
  { label: 'Location', value: 'Hosted by SkilloraClouds' },
  { label: 'Uptime', value: '99.9% protected' },
]

export default function AboutPage() {
  return (
    <section className="page">
      <div className="container">
        <div className="page-header">
          <h1>About <span className="accent">Everest SMP</span></h1>
          <p className="page-subtitle">A Minecraft community born in the Himalayas 🇳🇵</p>
        </div>

        <div className="about-grid">
          <div className="about-main glass">
            <h2>Our Story</h2>
            <p>
              Everest SMP started as a small dream in the shadow of the world's highest peaks —
              a survival server where Nepali players and friends from around the world could
              come together, build, and create memories.
            </p>
            <p>
              Today, Everest SMP is a growing community focused on friendly survival,
              epic builds, and community events. Whether you're a seasoned builder or
              exploring Minecraft for the first time, there's a place for you here.
            </p>
            <div className="about-details">
              {details.map((d, i) => (
                <div className="detail-row" key={i}>
                  <span className="detail-label">{d.label}</span>
                  <span className="detail-value">{d.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-side">
            <div className="side-card glass">
              <h3><i className="fas fa-mountain" style={{ color: '#F59E0B' }}></i> Proudly Nepali</h3>
              <p>Rooted in Nepali culture, open to players worldwide.</p>
            </div>
            <div className="side-card glass">
              <h3><i className="fas fa-gamepad" style={{ color: '#22C55E' }}></i> Survival Focus</h3>
              <p>Pure survival gameplay with a friendly, supportive community.</p>
            </div>
            <div className="side-card glass">
              <h3><i className="fas fa-calendar-star" style={{ color: '#EF4444' }}></i> Weekly Events</h3>
              <p>Build battles, hunts, and seasonal celebrations.</p>
            </div>
            <a href="https://discord.gg/everestsmp" target="_blank" className="btn btn-discord" style={{ width: '100%', justifyContent: 'center' }} rel="noreferrer">
              <i className="fab fa-discord"></i> Join Our Community
            </a>
          </div>
        </div>

        <div className="rules-section">
          <h2 className="section-title">Server <span className="accent">Rules</span></h2>
          <p className="section-subtitle">Keep it fair, keep it fun</p>
          <div className="rules-grid">
            {rules.map((r, i) => (
              <div className="rule-card glass" key={i}>
                <i className={`fas ${r.icon}`} style={{ color: '#EF4444' }}></i>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
