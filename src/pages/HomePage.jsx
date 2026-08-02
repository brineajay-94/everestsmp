import { Link } from 'react-router-dom'
import ServerStatus from '../components/ServerStatus'

const features = [
  { icon: 'fa-tree', title: 'Survival SMP', desc: 'Pure vanilla-style survival in a peaceful Nepali community.', color: '#22C55E' },
  { icon: 'fa-fire', title: 'Events & Contests', desc: 'Weekly build battles, treasure hunts and community events.', color: '#EF4444' },
  { icon: 'fa-shield-alt', title: 'DDoS Protection', desc: 'Secure 24/7 uptime powered by SkilloraClouds.', color: '#3B82F6' },
  { icon: 'fa-users', title: 'Friendly Community', desc: 'A welcoming home for players from Nepal and beyond.', color: '#F59E0B' },
]

const videos = [
  { id: 'cwyn8rPTFc8', title: 'Everest SMP — The Journey So Far' },
  { id: '6gpn16FqGQ8', title: 'Latest Minecraft Adventure' },
]

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <span className="hero-badge"><span className="flag">🇳🇵</span> Nepali Minecraft SMP</span>
        <h1 className="hero-title">Everest <span className="accent">SMP</span></h1>
        <p className="hero-subtitle">
          From the shadow of the Himalayas — a survival Minecraft community where players
          build, explore, and make memories together.
        </p>
        <div className="hero-buttons">
          <a href="https://discord.gg/everestsmp" target="_blank" className="btn btn-discord" rel="noreferrer">
            <i className="fab fa-discord"></i> Join Discord
          </a>
          <Link to="/apply" className="btn btn-outline">
            <i className="fas fa-file-alt"></i> Apply to Join
          </Link>
        </div>
      </section>

      <section className="status-section">
        <div className="container">
          <h2 className="section-title">Live <span className="accent">Server Status</span></h2>
          <p className="section-subtitle">Real-time status — updates every 30 seconds</p>
          <ServerStatus />
        </div>
      </section>

      <section className="section features-section">
        <div className="container">
          <h2 className="section-title">Why <span className="accent">Everest SMP?</span></h2>
          <p className="section-subtitle">Everything you need for the perfect Minecraft experience</p>
          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-card glass" key={i}>
                <i className={`fas ${f.icon}`} style={{ color: f.color }}></i>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section videos-section">
        <div className="container">
          <h2 className="section-title">Latest <span className="accent">Videos</span></h2>
          <p className="section-subtitle">From the Everest SMP world</p>
          <div className="videos-embed-grid">
            {videos.map((v, i) => (
              <div className="video-embed-card glass" key={i}>
                <h3>{v.title}</h3>
                <div className="video-embed">
                  <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${v.id}`} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <a href="https://youtube.com/@brineajay" target="_blank" className="btn btn-youtube btn-lg" rel="noreferrer">
              <i className="fab fa-youtube"></i> Watch More on YouTube
            </a>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-card glass">
            <h2>Ready to join the adventure?</h2>
            <p>Hop into our Discord to chat, or apply to get whitelisted on the server.</p>
            <div className="cta-buttons">
              <a href="https://discord.gg/everestsmp" target="_blank" className="btn btn-discord" rel="noreferrer">
                <i className="fab fa-discord"></i> Join Discord
              </a>
              <Link to="/apply" className="btn btn-youtube">
                <i className="fas fa-file-alt"></i> Apply Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
