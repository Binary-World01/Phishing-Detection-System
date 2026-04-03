import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import ParticleBackground from '../components/ParticleBackground'

const features = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00c3ff" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'AI Threat Engine',
    desc: 'Ensemble ML models trained on 50M+ phishing samples detect threats with 99.2% accuracy.',
    color: '#00c3ff',
    delay: 0.1,
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00ff9f" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
        <path d="M9 9h6M9 12h3"/>
      </svg>
    ),
    title: 'Shadow-Mirror Sandbox',
    desc: 'Isolated Chrome environment executes the target URL with real-time DOM and network capture.',
    color: '#00ff9f',
    delay: 0.2,
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#b14aed" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/>
      </svg>
    ),
    title: 'Live Intelligence Feed',
    desc: 'Real-time cross-reference against PhishTank, VirusTotal, Google SafeBrowsing, and proprietary threat DBs.',
    color: '#b14aed',
    delay: 0.3,
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ff3b3b" strokeWidth="1.5">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
        <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    ),
    title: 'Zero-Day Detection',
    desc: 'Behavioral heuristics catch novel attacks that signature-based tools miss — days before they\'re known.',
    color: '#ff3b3b',
    delay: 0.4,
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ffdd00" strokeWidth="1.5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    title: 'Real-Time Analytics',
    desc: 'Stream live analysis data with WebSocket for instant feedback on risk score, logs, and network behavior.',
    color: '#ffdd00',
    delay: 0.5,
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00c3ff" strokeWidth="1.5">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
        <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
      </svg>
    ),
    title: 'Forensic PDF Report',
    desc: 'Comprehensive audit-ready reports with evidence screenshots, timeline, and risk breakdown.',
    color: '#00c3ff',
    delay: 0.6,
  },
]

const stats = [
  { value: '99.2%', label: 'Detection Rate', color: '#00ff9f' },
  { value: '< 8s', label: 'Avg Scan Time', color: '#00c3ff' },
  { value: '50M+', label: 'Samples Trained', color: '#b14aed' },
  { value: '24/7', label: 'Live Monitoring', color: '#ff3b3b' },
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ParticleBackground />

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-6">
        {/* Radial glow behind hero */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full"
            style={{ background: 'radial-gradient(ellipse, rgba(0,195,255,0.06) 0%, transparent 70%)' }} />
        </div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-neon-green/30 bg-neon-green/5 mb-8"
        >
          <div className="live-dot" />
          <span className="font-mono text-xs text-neon-green tracking-widest">LIVE THREAT MONITORING ACTIVE</span>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-center mb-6"
        >
          <h1 className="font-orbitron font-black text-6xl md:text-8xl mb-4 leading-tight">
            <span className="neon-text-blue neon-flicker block">AEGIS</span>
            <span className="text-white block">VIEW</span>
            <span className="text-neon-green text-2xl md:text-3xl font-light tracking-[8px] block mt-2">
              ARTIFICIAL INTELLIGENCE
            </span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-inter text-lg md:text-xl text-white/50 text-center max-w-lg mb-12 leading-relaxed"
        >
          Detect phishing before it detects <span className="text-neon-blue">you.</span>
          <br />
          <span className="text-sm text-white/30">
            Real-time AI-powered cyber threat intelligence at your fingertips.
          </span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/scan')}
            id="cta-start-scan"
            className="relative overflow-hidden px-10 py-4 font-orbitron font-bold text-sm tracking-widest text-black rounded-lg"
            style={{
              background: 'linear-gradient(135deg, #00ff9f, #00c3ff)',
              boxShadow: '0 0 30px rgba(0,195,255,0.3), 0 0 60px rgba(0,255,159,0.15)',
            }}
          >
            <span className="relative z-10 flex items-center gap-2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
              START SCAN
            </span>
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/report')}
            id="cta-view-demo"
            className="btn-cyber px-10 py-4 text-sm"
          >
            VIEW DEMO REPORT
          </motion.button>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="glass-panel p-4 text-center border border-white/5 hover-lift cursor-default">
              <div className="font-orbitron font-black text-2xl mb-1" style={{ color: stat.color, textShadow: `0 0 10px ${stat.color}60` }}>
                {stat.value}
              </div>
              <div className="font-mono text-[10px] text-white/30 tracking-widest uppercase">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="font-mono text-[11px] text-neon-blue/60 tracking-[5px] mb-4">CAPABILITIES</div>
            <h2 className="font-orbitron font-bold text-3xl md:text-4xl text-white mb-4">
              Next-Gen <span className="neon-text-blue">Protection</span>
            </h2>
            <p className="text-white/30 font-inter max-w-md mx-auto">
              Six layers of AI-powered security analysis working in concert to neutralize threats before they reach users.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feat) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: feat.delay, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-panel p-6 cursor-default group"
                style={{ transition: 'box-shadow 0.3s ease' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 30px ${feat.color}20, 0 20px 40px rgba(0,0,0,0.5)`
                  ;(e.currentTarget as HTMLDivElement).style.borderColor = `${feat.color}40`
                }}
                onMouseLeave={e => {
                  ;(e.currentTarget as HTMLDivElement).style.boxShadow = ''
                  ;(e.currentTarget as HTMLDivElement).style.borderColor = ''
                }}
              >
                <div className="mb-4 group-hover:scale-110 transition-transform duration-300 w-fit">
                  <div style={{ filter: `drop-shadow(0 0 8px ${feat.color}60)` }}>
                    {feat.icon}
                  </div>
                </div>
                <h3 className="font-orbitron font-bold text-base text-white mb-2 group-hover:brightness-125 transition-all">
                  {feat.title}
                </h3>
                <p className="font-inter text-sm text-white/40 leading-relaxed">
                  {feat.desc}
                </p>
                <div className="mt-4 h-px w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: `linear-gradient(to right, ${feat.color}, transparent)` }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass-panel p-12 border border-neon-blue/20"
            style={{ boxShadow: '0 0 60px rgba(0,195,255,0.05)' }}>
            <h2 className="font-orbitron font-black text-3xl text-white mb-4">
              Ready to <span className="neon-text-green">Secure</span> Your System?
            </h2>
            <p className="font-inter text-white/40 mb-8">
              Run your first scan in seconds. No account required.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/scan')}
              id="cta-bottom-scan"
              className="btn-cyber text-sm py-3 px-12 btn-success"
            >
              LAUNCH THREAT SCANNER →
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  )
}
