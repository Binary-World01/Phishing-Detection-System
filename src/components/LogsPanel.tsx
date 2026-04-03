import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export interface LogEntry {
  id: string
  timestamp: string
  level: 'INFO' | 'WARNING' | 'ALERT' | 'SUCCESS'
  message: string
}

interface LogsPanelProps {
  logs: LogEntry[]
  isStreaming: boolean
}

const levelConfig = {
  INFO: {
    color: 'text-neon-blue',
    bg: 'bg-neon-blue/5',
    border: 'border-neon-blue/20',
    prefix: '[INFO ]',
  },
  WARNING: {
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/5',
    border: 'border-yellow-400/20',
    prefix: '[WARN ]',
  },
  ALERT: {
    color: 'text-neon-red',
    bg: 'bg-neon-red/5',
    border: 'border-neon-red/30',
    prefix: '[ALERT]',
  },
  SUCCESS: {
    color: 'text-neon-green',
    bg: 'bg-neon-green/5',
    border: 'border-neon-green/20',
    prefix: '[OK   ]',
  },
}

function LogLine({ entry, index }: { entry: LogEntry; index: number }) {
  const [displayText, setDisplayText] = useState('')
  const [shaking, setShaking] = useState(false)
  const cfg = levelConfig[entry.level]

  useEffect(() => {
    // Typing animation
    let i = 0
    const text = entry.message
    const interval = setInterval(() => {
      setDisplayText(text.slice(0, i + 1))
      i++
      if (i >= text.length) clearInterval(interval)
    }, 18)

    // Shake on ALERT
    if (entry.level === 'ALERT') {
      setTimeout(() => setShaking(true), 50)
      setTimeout(() => setShaking(false), 500)
    }

    return () => clearInterval(interval)
  }, [entry.message, entry.level])

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className={`flex items-start gap-2 px-3 py-1.5 rounded border-l-2 mb-1 ${cfg.bg} ${cfg.border} ${
        entry.level === 'ALERT' ? 'animate-glitch' : ''
      } ${shaking ? 'animate-shake' : ''}`}
    >
      {/* Timestamp */}
      <span className="font-mono text-[10px] text-white/20 shrink-0 mt-0.5">
        {entry.timestamp}
      </span>

      {/* Level badge */}
      <span className={`font-mono text-[10px] font-bold ${cfg.color} shrink-0 mt-0.5 ${
        entry.level === 'ALERT' ? 'animate-pulse' : ''
      }`}>
        {cfg.prefix}
      </span>

      {/* Message with typing effect */}
      <span className={`font-mono text-xs leading-relaxed ${cfg.color} opacity-90`}>
        {displayText}
        {displayText.length < entry.message.length && (
          <span className="typing-cursor" />
        )}
      </span>

      {/* Glitch overlay for ALERT */}
      {entry.level === 'ALERT' && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-20 animate-glitch"
            style={{ background: 'linear-gradient(transparent 50%, rgba(255,59,59,0.1) 50%)', backgroundSize: '100% 4px' }} />
        </div>
      )}
    </motion.div>
  )
}

export default function LogsPanel({ logs, isStreaming }: LogsPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [logs])

  return (
    <div className="glass-panel p-5 flex flex-col gap-4" style={{ minHeight: 320 }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div>
            <div className="font-orbitron text-xs text-white/40 tracking-widest mb-0.5">NEURAL DETECTION ENGINE</div>
            <h2 className="font-orbitron font-bold text-lg text-white">Detection Logs</h2>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Log count badges */}
          <div className="flex gap-2">
            {(['INFO', 'WARNING', 'ALERT'] as const).map(level => {
              const count = logs.filter(l => l.level === level).length
              if (count === 0) return null
              return (
                <span key={level} className={`font-orbitron text-[10px] px-2 py-0.5 rounded border ${levelConfig[level].color} ${levelConfig[level].border} ${levelConfig[level].bg}`}>
                  {count} {level}
                </span>
              )
            })}
          </div>
          {isStreaming && (
            <div className="flex items-center gap-1.5">
              <div className="live-dot" />
              <span className="font-mono text-[10px] text-neon-green tracking-widest">STREAMING</span>
            </div>
          )}
        </div>
      </div>

      {/* Terminal screen */}
      <div
        ref={scrollRef}
        className="terminal-screen rounded-lg p-4 overflow-y-auto flex-1 border border-white/5 relative"
        style={{ maxHeight: 260, minHeight: 180 }}
      >
        {/* Terminal top bar */}
        <div className="absolute top-0 left-0 right-0 h-6 bg-white/5 flex items-center gap-1.5 px-3 rounded-t-lg">
          <div className="w-1.5 h-1.5 rounded-full bg-neon-red/50" />
          <div className="w-1.5 h-1.5 rounded-full bg-yellow-400/50" />
          <div className="w-1.5 h-1.5 rounded-full bg-neon-green/50" />
          <span className="font-mono text-[9px] text-white/20 ml-2 tracking-widest">aegisview::detection_engine — zsh</span>
        </div>

        <div className="pt-5">
          {logs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-24 text-white/20">
              <span className="font-mono text-xs tracking-widest">AWAITING SCAN INITIALIZATION...</span>
              <span className="font-mono text-[10px] text-white/10 mt-1">$ aegis --listen --stream</span>
            </div>
          ) : (
            <AnimatePresence>
              {logs.map((log, i) => (
                <LogLine key={log.id} entry={log} index={i} />
              ))}
            </AnimatePresence>
          )}

          {/* Blinking cursor at bottom */}
          {isStreaming && (
            <div className="font-mono text-[11px] text-neon-green/50 mt-1">
              $ <span className="typing-cursor" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
