import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const HISTORY_DATA = [
  { id: 'ae3f9c12', url: 'https://paypa1-secure-login.xyz/verify', score: 87, verdict: 'PHISHING', date: '2026-04-03 16:31', duration: '7.2s' },
  { id: 'b2d4e891', url: 'https://update-google-account.tk/confirm', score: 93, verdict: 'PHISHING', date: '2026-04-03 14:15', duration: '6.8s' },
  { id: 'c9f12a34', url: 'https://github.com', score: 4, verdict: 'CLEAN', date: '2026-04-03 11:04', duration: '5.1s' },
  { id: 'd5a78bc2', url: 'http://netflix-verify-account.ml/login', score: 91, verdict: 'PHISHING', date: '2026-04-02 20:47', duration: '8.3s' },
  { id: 'e1b3c5d7', url: 'https://amazon.com/deals', score: 2, verdict: 'CLEAN', date: '2026-04-02 18:22', duration: '4.9s' },
  { id: 'f6e4d2c1', url: 'https://secure-bankofamerica.xyz/signin', score: 78, verdict: 'SUSPICIOUS', date: '2026-04-02 10:15', duration: '7.6s' },
  { id: 'a7b2c3d4', url: 'https://apple-id-verify.ga/account', score: 85, verdict: 'PHISHING', date: '2026-04-01 22:31', duration: '6.9s' },
  { id: 'b8c9d0e1', url: 'https://cloudflare.com', score: 1, verdict: 'CLEAN', date: '2026-04-01 16:47', duration: '4.5s' },
]

const verdictStyle = {
  PHISHING: 'text-neon-red border-neon-red/40 bg-neon-red/10',
  SUSPICIOUS: 'text-yellow-400 border-yellow-400/40 bg-yellow-400/10',
  CLEAN: 'text-neon-green border-neon-green/40 bg-neon-green/10',
}

export default function History() {
  const navigate = useNavigate()

  const stats = {
    total: HISTORY_DATA.length,
    phishing: HISTORY_DATA.filter(d => d.verdict === 'PHISHING').length,
    suspicious: HISTORY_DATA.filter(d => d.verdict === 'SUSPICIOUS').length,
    clean: HISTORY_DATA.filter(d => d.verdict === 'CLEAN').length,
  }

  return (
    <div className="relative min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <div className="font-mono text-[10px] text-neon-blue/50 tracking-[5px] mb-1">AEGISVIEW AI / HISTORY</div>
            <h1 className="font-orbitron font-black text-2xl md:text-3xl text-white">
              Scan <span className="neon-text-blue">History</span>
            </h1>
          </div>
          <button onClick={() => navigate('/scan')} className="btn-cyber text-xs py-2 px-6">
            + NEW SCAN
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
        >
          {[
            { label: 'Total Scans', value: stats.total, color: '#00c3ff' },
            { label: 'Phishing', value: stats.phishing, color: '#ff3b3b' },
            { label: 'Suspicious', value: stats.suspicious, color: '#ffdd00' },
            { label: 'Clean', value: stats.clean, color: '#00ff9f' },
          ].map((s) => (
            <motion.div
              key={s.label}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass-panel p-4 text-center border border-white/5 cursor-default"
            >
              <div className="font-orbitron font-black text-3xl mb-1" style={{ color: s.color, textShadow: `0 0 10px ${s.color}60` }}>
                {s.value}
              </div>
              <div className="font-mono text-[10px] text-white/30 tracking-widest uppercase">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel overflow-hidden"
        >
          {/* Table header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-white/5 bg-white/2">
            {['#', 'URL', 'Score', 'Verdict', 'Date', 'Duration', 'Action'].map(h => (
              <div key={h} className={`font-orbitron text-[10px] text-white/30 tracking-widest uppercase ${
                h === 'URL' ? 'col-span-4' : h === '#' ? 'col-span-1' : 'col-span-2'
              }`}>{h}</div>
            ))}
          </div>

          {HISTORY_DATA.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * i }}
              whileHover={{ backgroundColor: 'rgba(0,195,255,0.03)' }}
              className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-white/5 items-center cursor-default transition-colors"
            >
              {/* # */}
              <div className="col-span-1 font-mono text-xs text-white/20">{String(i + 1).padStart(2, '0')}</div>

              {/* URL */}
              <div className="col-span-4">
                <div className="font-mono text-xs text-white/60 truncate">{entry.url}</div>
                <div className="font-mono text-[10px] text-white/20">ID: {entry.id.toUpperCase()}</div>
              </div>

              {/* Score */}
              <div className="col-span-2">
                <span className={`font-orbitron font-bold text-sm ${
                  entry.score >= 70 ? 'text-neon-red' :
                  entry.score >= 40 ? 'text-yellow-400' :
                  'text-neon-green'
                }`}>{entry.score}</span>
                <span className="font-mono text-[10px] text-white/20">/100</span>
              </div>

              {/* Verdict */}
              <div className="col-span-2">
                <span className={`font-orbitron text-[10px] font-bold px-2 py-1 rounded border ${verdictStyle[entry.verdict as keyof typeof verdictStyle]}`}>
                  {entry.verdict}
                </span>
              </div>

              {/* Date */}
              <div className="col-span-2 font-mono text-[11px] text-white/30">{entry.date}</div>

              {/* Duration */}
              <div className="col-span-1 font-mono text-[11px] text-neon-blue/40">{entry.duration}</div>

              {/* ... Action removed for grid alignment */}
            </motion.div>
          ))}
        </motion.div>

        {/* Footer note */}
        <div className="mt-4 text-center font-mono text-[10px] text-white/20 tracking-widest">
          SHOWING LAST {HISTORY_DATA.length} SCANS · ENCRYPTED AT REST · PURGED AFTER 30 DAYS
        </div>
      </div>
    </div>
  )
}
