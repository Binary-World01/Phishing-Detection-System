import { motion } from 'framer-motion'

interface SandboxViewerProps {
  imageBase64?: string
  url?: string
  isActive: boolean
}

export default function SandboxViewer({ imageBase64, url, isActive }: SandboxViewerProps) {
  return (
    <div className="glass-panel p-6 h-full flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="font-orbitron text-xs text-white/40 tracking-widest mb-1">SHADOW-MIRROR SANDBOX</div>
          <h2 className="font-orbitron font-bold text-lg text-white">Isolated Viewer</h2>
        </div>
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-orbitron font-bold tracking-widest ${
          isActive
            ? 'border-neon-green/50 text-neon-green bg-neon-green/10 animate-pulse'
            : 'border-white/10 text-white/30'
        }`}>
          <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-neon-green live-dot' : 'bg-white/20'}`} />
          {isActive ? 'ACTIVE' : 'STANDBY'}
        </div>
      </div>

      {/* Fake Browser Window */}
      <div className="flex-1 rounded-lg overflow-hidden border border-neon-blue/20 shadow-neon-blue/10 shadow-lg scanline-sweep">
        {/* Browser Chrome */}
        <div className="bg-black/80 px-3 py-2 flex items-center gap-2 border-b border-white/10">
          {/* Traffic lights */}
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-neon-red/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-neon-green/70" />
          </div>

          {/* URL bar */}
          <div className="flex-1 flex items-center gap-2 bg-white/5 rounded px-3 py-1 border border-white/10 mx-2">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={isActive ? '#00ff9f' : '#ffffff40'} strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <span className="font-mono text-[11px] text-white/50 truncate flex-1">
              {url || 'about:blank'}
            </span>
          </div>

          {/* Isolated label */}
          <div className="flex items-center gap-1 text-neon-green/60">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="10"/>
            </svg>
            <span className="font-mono text-[9px] tracking-widest">ISOLATED</span>
          </div>
        </div>

        {/* Browser Content Area */}
        <div className="relative bg-black min-h-[300px] flex items-center justify-center overflow-hidden">
          {/* Scanlines on content */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.2) 2px, rgba(0,0,0,0.2) 4px)',
            zIndex: 10,
          }} />

          {imageBase64 ? (
            <img
              src={`data:image/png;base64,${imageBase64}`}
              alt="Sandboxed page screenshot"
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0.9) saturate(0.9)' }}
            />
          ) : (
            <div className="text-center p-8">
              {isActive ? (
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex flex-col items-center gap-4"
                >
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-full border-2 border-neon-blue/30 animate-ping" />
                    <div className="absolute inset-2 rounded-full border-2 border-neon-blue/50 animate-spin-slow" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00c3ff" strokeWidth="1.5">
                        <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
                      </svg>
                    </div>
                  </div>
                  <div className="font-mono text-xs text-neon-blue/60 tracking-widest">INITIALIZING ENVIRONMENT...</div>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center gap-4">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1">
                    <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
                  </svg>
                  <div className="font-mono text-xs text-white/20 tracking-widest">AWAITING TARGET</div>
                  <div className="font-mono text-[10px] text-white/10">Submit a URL to activate the sandbox</div>
                </div>
              )}
            </div>
          )}

          {/* Corner overlays */}
          <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-neon-blue/30" />
          <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-neon-blue/30" />
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-neon-blue/30" />
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-neon-blue/30" />
        </div>
      </div>

      {/* Bottom info */}
      <div className="flex items-center justify-between text-[10px] font-mono text-white/20 tracking-widest">
        <span>ENCRYPTED · ISOLATED · READ-ONLY</span>
        <span className="text-neon-blue/40">AegisView Sandbox v2.4</span>
      </div>
    </div>
  )
}
