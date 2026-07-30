export default function ServerHeader({ server, config }) {
  if (!server) {
    return (
      <div className="server-header">
        <h1>Everest</h1>
        <p className="server-subtitle">Minecraft Server</p>
        <div className="status-badges">
          <span className="badge badge-loading">Loading...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="server-header">
      <h1>{config?.name || 'Everest'}</h1>
      <p className="server-subtitle">Minecraft Server</p>
      <div className="status-badges">
        <span className={`badge ${server.online ? 'badge-online' : 'badge-offline'}`}>
          <span className={`state-dot ${server.online ? 'dot-online' : ''}`} />
          {server.online ? 'Online' : 'Offline'}
        </span>
        {server.version && (
          <span className="badge badge-version">{server.version}</span>
        )}
      </div>
    </div>
  )
}
