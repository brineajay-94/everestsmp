export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <a href="https://youtube.com/@brineajay" target="_blank" className="footer-link youtube" aria-label="YouTube" rel="noreferrer">
          <i className="fab fa-youtube"></i>
        </a>
        <a href="https://discord.gg/everestsmp" target="_blank" className="footer-link discord" aria-label="Discord" rel="noreferrer">
          <i className="fab fa-discord"></i>
        </a>
        <a href="https://github.com/brineajay-94" target="_blank" className="footer-link github" aria-label="GitHub" rel="noreferrer">
          <i className="fab fa-github"></i>
        </a>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Everest SMP · Made with <span className="heart">❤</span> in Nepal <span className="flag">🇳🇵</span></p>
    </footer>
  )
}
