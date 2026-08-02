import ServerStatus from './components/ServerStatus'

export default function App() {
  return (
    <div className="app">
      <div className="app-bg"></div>
      <div className="snowflakes">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="snowflake" style={{
            left: `${Math.random() * 100}%`,
            width: `${2 + Math.random() * 4}px`, height: `${2 + Math.random() * 4}px`,
            animationDuration: `${10 + Math.random() * 15}s`,
            animationDelay: `${Math.random() * 10}s`,
            opacity: 0.2 + Math.random() * 0.4,
          }}></div>
        ))}
      </div>
      <main className="status-page">
        <ServerStatus />
      </main>
    </div>
  )
}
