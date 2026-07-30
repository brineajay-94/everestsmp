const ADDRESS = 'everestpeak.enderman.cloud'
const PORT = '42955'
const WORKER_URL = 'https://everest-api.ajaykafle254.workers.dev'

export const SERVER_CONFIG = {
  id: '2126729',
  address: ADDRESS,
  port: PORT,
  name: 'Everest',
  renewUrl: `https://freemcserver.net/server/2126729`,
}

async function fetchMcapi() {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 6000)
  try {
    const res = await fetch(`https://mcapi.us/server/status?ip=${ADDRESS}&port=${PORT}`, { signal: ctrl.signal })
    clearTimeout(timer)
    if (!res.ok) return null
    const json = await res.json()
    if (typeof json.online === 'undefined') return null

    const rawVersion = json.server?.name || ''
    const rawMotd = json.motd || ''
    return {
      playerCount: json.players?.now ?? 0,
      maxPlayers: json.players?.max ?? 0,
      players: json.players?.sample?.map(p => p.name.replace(/§[0-9a-fklmnor]/g, '').trim()) || [],
      motd: rawMotd.replace(/§[0-9a-fklmnor]/g, '').trim() || 'A Minecraft Server',
      version: rawVersion.replace(/§[0-9a-fklmnor]/g, '').trim(),
      protocol: json.server?.protocol || 0,
      pingOk: json.online,
    }
  } catch {
    clearTimeout(timer)
    return null
  }
}

async function fetchWorker() {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 5000)
  try {
    const res = await fetch(`${WORKER_URL}/api/server`, { signal: ctrl.signal })
    clearTimeout(timer)
    if (!res.ok) return null
    const data = await res.json()
    return data.success ? data : null
  } catch {
    clearTimeout(timer)
    return null
  }
}

export async function fetchServerStatus() {
  // Try worker first
  const worker = await fetchWorker()
  if (worker) {
    const isExpired = worker.status === 'Expired'
    if (!worker.running || isExpired) {
      return {
        playerCount: 0, maxPlayers: 0, players: [], motd: '',
        version: '', protocol: 0,
        online: false, expired: isExpired,
        runState: isExpired ? 'Expired' : 'Offline',
        address: ADDRESS, port: PORT,
      }
    }
    // Server is running — get game data from mcapi
    const mcapi = await fetchMcapi()
    if (mcapi && mcapi.pingOk) {
      return {
        playerCount: mcapi.playerCount, maxPlayers: mcapi.maxPlayers,
        players: mcapi.players, motd: mcapi.motd,
        version: mcapi.version, protocol: mcapi.protocol,
        online: true, expired: false,
        runState: 'Online',
        address: ADDRESS, port: PORT,
      }
    }
    return {
      playerCount: 0, maxPlayers: 0, players: [], motd: '',
      version: '', protocol: 0,
      online: true, expired: false,
      runState: 'Starting',
      address: ADDRESS, port: PORT,
    }
  }

  // Fallback: mcapi only (when worker fails / token limit)
  const mcapi = await fetchMcapi()
  if (!mcapi) return null
  const isExpired = mcapi.pingOk && (
    mcapi.version.includes('Offline') ||
    mcapi.motd.toLowerCase().includes('expired')
  )
  return {
    playerCount: mcapi.playerCount, maxPlayers: mcapi.maxPlayers,
    players: mcapi.players, motd: mcapi.motd,
    version: mcapi.version, protocol: mcapi.protocol,
    online: mcapi.pingOk && !isExpired,
    expired: isExpired,
    runState: mcapi.pingOk && !isExpired ? 'Online' : isExpired ? 'Expired' : 'Offline',
    address: ADDRESS, port: PORT,
  }
}
