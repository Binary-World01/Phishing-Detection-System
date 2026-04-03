import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface RiskCardProps {
  score: number
  isAnimating: boolean
  domainAge?: string
  ssl?: boolean
  tld?: string
  ipInfo?: string
}

function getRiskLevel(score: number) {
  if (score < 30) return { label: 'LOW RISK', color: '#00ff9f', shadow: 'shadow-neon-green', textClass: 'risk-low' }
  if (score < 60) return { label: 'MEDIUM RISK', color: '#ffdd00', shadow: '', textClass: 'risk-medium' }
  if (score < 80) return { label: 'HIGH RISK', color: '#ff8800', shadow: '', textClass: 'risk-high' }
  return { label: 'CRITICAL', color: '#ff3b3b', shadow: 'shadow-neon-red', textClass: 'risk-critical' }
}

// SVG circular progress ring
function RingProgress({ score, color }: { score: number; color: string }) {
  const size = 200
  const strokeWidth = 8
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={strokeWidth}
        />
        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.5s ease',
            filter: `drop-shadow(0 0 6px ${color}) drop-shadow(0 0 12px ${color}40)`,
          }}
        />
      </svg>
      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          key={score}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="font-orbitron font-black text-5xl"
          style={{ color, textShadow: `0 0 20px ${color}80` }}
        >
          {score}
        </motion.span>
        <span className="font-mono text-xs text-white/40 tracking-widest mt-1">/100</span>
      </div>
    </div>
  )
}

export default function RiskCard({ score, isAnimating, domainAge, ssl, tld, ipInfo }: RiskCardProps) {
  const [displayScore, setDisplayScore] = useState(0)
  const risk = getRiskLevel(displayScore)

  useEffect(() => {
    if (!isAnimating) return
    setDisplayScore(0)
    let start = 0
    const end = score
    const duration = 1800
    const step = (timestamp: number, startTime: number) => {
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayScore(Math.round(eased * end))
      if (progress < 1) requestAnimationFrame(ts => step(ts, startTime))
    }
    requestAnimationFrame(ts => step(ts, ts))
  }, [score, isAnimating])

  useEffect(() => {
    if (!isAnimating) setDisplayScore(score)
  }, [score, isAnimating])

  const metaCards = [
    {
      label: 'Domain Age',
      value: domainAge || '—',
      icon: '📅',
      color: !domainAge ? 'text-white/30' : parseInt(domainAge) < 30 ? 'text-neon-red' : 'text-neon-green',
    },
    {
      label: 'SSL Status',
      value: ssl === undefined ? '—' : ssl ? 'VALID' : 'INVALID',
      icon: ssl ? '🔒' : '🔓',
      color: ssl === undefined ? 'text-white/30' : ssl ? 'text-neon-green' : 'text-neon-red',
    },
    {
      label: 'TLD',
      value: tld || '—',
      icon: '🌐',
      color: !tld ? 'text-white/30' : ['xyz', 'tk', 'ml', 'ga', 'cf'].includes(tld.toLowerCase()) ? 'text-neon-red' : 'text-neon-blue',
    },
    {
      label: 'IP / Host',
      value: ipInfo || '—',
      icon: '🖥',
      color: !ipInfo ? 'text-white/30' : 'text-neon-blue',
    },
  ]

  return (
    <div className="glass-panel p-6 h-full flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="font-orbitron text-xs text-white/40 tracking-widest mb-1">THREAT RISK ENGINE</div>
          <h2 className="font-orbitron font-bold text-lg text-white">Risk Analysis</h2>
        </div>
        <motion.div
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={`px-3 py-1 rounded font-orbitron text-xs font-bold tracking-widest border ${
            displayScore >= 80 ? 'border-neon-red/60 text-neon-red bg-neon-red/10' :
            displayScore >= 60 ? 'border-yellow-500/60 text-yellow-400 bg-yellow-500/10' :
            displayScore >= 30 ? 'border-orange-400/60 text-orange-400 bg-orange-500/10' :
            'border-neon-green/60 text-neon-green bg-neon-green/10'
          }`}
        >
          {risk.label}
        </motion.div>
      </div>

      {/* Ring + Score */}
      <div className="flex justify-center">
        <RingProgress score={displayScore} color={risk.color} />
      </div>

      {/* Meta info grid */}
      <div className="grid grid-cols-2 gap-3">
        {metaCards.map((card) => (
          <div
            key={card.label}
            className="hover-lift glass-panel-dark p-3 rounded-lg border border-white/5 hover:border-neon-blue/30 transition-all duration-300 group cursor-default"
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-base group-hover:scale-110 transition-transform">{card.icon}</span>
              <span className="font-mono text-[10px] text-white/30 tracking-widest uppercase">{card.label}</span>
            </div>
            <div className={`font-orbitron text-sm font-bold ${card.color} group-hover:brightness-125 transition-all`}>
              {card.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
