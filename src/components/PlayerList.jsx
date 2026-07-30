export default function PlayerList({ server }) {
  if (!server) return null

  const empty = !server.players || server.players.length === 0

  return (
    <div className="col">
      <div className="card">
        <div className="card-header">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          Online Players
        </div>
        <div className="card-body">
          <div className="player-count">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span className="count-online">{server.playerCount}</span>
            <span className="count-sep">/</span>
            <span className="count-max">{server.maxPlayers}</span>
            <span className="count-label">players online</span>
          </div>
          <div className="player-list">
            {empty ? (
              <div className="player-empty">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                <p>No players online</p>
              </div>
            ) : (
              server.players.map((name, i) => (
                <div key={i} className="player-item">
                  <div className="player-avatar">{name.charAt(0).toUpperCase()}</div>
                  <span className="player-name">{name}</span>
                </div>
              ))
            )}
          </div>
          <p className="update-note">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
            Updates every 30s
          </p>
        </div>
      </div>
    </div>
  )
}
