interface StatusIndicatorProps {
  status: 'idle' | 'scanning' | 'complete' | 'error'
}

const statusConfig = {
  idle: { label: 'STANDBY', color: 'text-white/40', dot: 'bg-white/30', pulse: false },
  scanning: { label: 'LIVE SCANNING', color: 'text-neon-green', dot: 'bg-neon-green', pulse: true },
  complete: { label: 'SCAN COMPLETE', color: 'text-neon-blue', dot: 'bg-neon-blue', pulse: false },
  error: { label: 'ERROR DETECTED', color: 'text-neon-red', dot: 'bg-neon-red', pulse: true },
}

export default function StatusIndicator({ status }: StatusIndicatorProps) {
  const cfg = statusConfig[status]

  return (
    <div className={`flex items-center gap-2.5 px-4 py-2 rounded-full border transition-all duration-500 ${
      status === 'scanning'
        ? 'border-neon-green/40 bg-neon-green/5 shadow-neon-green'
        : status === 'complete'
        ? 'border-neon-blue/40 bg-neon-blue/5'
        : status === 'error'
        ? 'border-neon-red/40 bg-neon-red/5'
        : 'border-white/10 bg-white/5'
    }`}>
      {/* Dot */}
      <div className="relative flex items-center justify-center">
        <div className={`w-2 h-2 rounded-full ${cfg.dot} ${cfg.pulse ? 'animate-pulse' : ''}`} />
        {cfg.pulse && (
          <div className={`absolute inset-0 rounded-full ${cfg.dot} opacity-30 animate-ping`} />
        )}
      </div>

      {/* Label */}
      <span className={`font-orbitron text-xs font-bold tracking-[3px] ${cfg.color} ${status === 'scanning' ? 'animate-pulse' : ''}`}>
        {cfg.label}
      </span>

      {/* Activity bars when scanning */}
      {status === 'scanning' && (
        <div className="flex items-end gap-0.5 h-4">
          {[1, 2, 3, 4].map(i => (
            <div
              key={i}
              className="w-0.5 bg-neon-green rounded-full"
              style={{
                height: `${Math.random() * 60 + 40}%`,
                animation: `barPulse ${0.5 + i * 0.1}s ease-in-out infinite alternate`,
              }}
            />
          ))}
        </div>
      )}

      <style>{`
        @keyframes barPulse {
          from { transform: scaleY(0.3); }
          to { transform: scaleY(1); }
        }
      `}</style>
    </div>
  )
}
