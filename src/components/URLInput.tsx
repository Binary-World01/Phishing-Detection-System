import { useState, useRef } from 'react'
import { motion } from 'framer-motion'

interface URLInputProps {
  onScan: (url: string) => void
  isScanning: boolean
}

export default function URLInput({ onScan, isScanning }: URLInputProps) {
  const [url, setUrl] = useState('')
  const [focused, setFocused] = useState(false)
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([])
  const btnRef = useRef<HTMLButtonElement>(null)

  const handleScan = () => {
    if (!url.trim() || isScanning) return
    onScan(url.trim())
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleScan()
  }

  const handleRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = btnRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const id = Date.now()
    setRipples(prev => [...prev, { id, x, y }])
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 800)
    handleScan()
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Label */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-1.5 h-1.5 rounded-full bg-neon-blue animate-pulse" />
        <span className="font-mono text-xs text-white/40 tracking-widest uppercase">
          Enter Target URL for Analysis
        </span>
      </div>

      {/* Input Row */}
      <div className={`flex gap-3 p-1 rounded-lg border transition-all duration-500 ${
        focused
          ? 'border-neon-blue shadow-neon-blue bg-neon-blue/5'
          : 'border-white/10 bg-white/5'
      }`}>
        {/* URL icon */}
        <div className="flex items-center pl-3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={focused ? '#00c3ff' : '#ffffff40'} strokeWidth="1.5" className="transition-colors duration-300">
            <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
            <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
          </svg>
        </div>

        <input
          type="url"
          value={url}
          onChange={e => setUrl(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="https://suspicious-site.example.com"
          className="flex-1 bg-transparent py-4 px-2 cyber-input border-0 shadow-none text-base"
          id="url-input"
          aria-label="Target URL"
          autoComplete="off"
        />

        {/* Scan Button */}
        <button
          ref={btnRef}
          onClick={handleRipple}
          disabled={isScanning || !url.trim()}
          className={`relative overflow-hidden px-8 rounded-md font-orbitron text-sm font-bold tracking-widest uppercase transition-all duration-300 ${
            isScanning
              ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/50 cursor-wait'
              : url.trim()
              ? 'bg-gradient-to-r from-neon-blue to-neon-green text-black hover:from-neon-green hover:to-neon-blue hover:shadow-neon-blue hover:scale-105'
              : 'bg-white/5 text-white/20 border border-white/10 cursor-not-allowed'
          }`}
          id="scan-button"
          aria-label="Start scan"
        >
          {/* Ripple effects */}
          {ripples.map(r => (
            <span
              key={r.id}
              className="absolute rounded-full bg-white/30 pointer-events-none"
              style={{
                left: r.x,
                top: r.y,
                width: 8,
                height: 8,
                transform: 'translate(-50%,-50%) scale(0)',
                animation: 'rippleEffect 0.8s ease-out forwards',
              }}
            />
          ))}

          {isScanning ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="32" strokeLinecap="round"/>
              </svg>
              SCANNING...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
              SCAN &amp; SIMULATE
            </span>
          )}
        </button>
      </div>

      {/* Bottom hint */}
      <div className="flex items-center gap-4 mt-2 px-2">
        <span className="font-mono text-[11px] text-white/20">
          [HTTP/HTTPS supported] · [Isolated sandbox environment] · [AI-powered analysis]
        </span>
      </div>

      <style>{`
        @keyframes rippleEffect {
          to { transform: translate(-50%,-50%) scale(40); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
