import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/scan', label: 'Scan' },
  { path: '/report', label: 'Report' },
  { path: '/history', label: 'History' },
]

export default function Navbar() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel-dark border-b border-neon-blue/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <polygon points="16,2 30,9 30,23 16,30 2,23 2,9" stroke="#00c3ff" strokeWidth="1.5" fill="none" className="group-hover:stroke-neon-green transition-colors duration-300"/>
              <polygon points="16,8 24,12 24,20 16,24 8,20 8,12" stroke="#00c3ff" strokeWidth="1" fill="rgba(0,195,255,0.1)" className="group-hover:fill-neon-green/10 transition-colors duration-300"/>
              <circle cx="16" cy="16" r="3" fill="#00c3ff" className="group-hover:fill-neon-green transition-colors duration-300"/>
            </svg>
            <div className="absolute inset-0 bg-neon-blue/20 rounded-full blur-md group-hover:bg-neon-green/20 transition-colors duration-300" />
          </div>
          <div>
            <span className="font-orbitron font-bold text-sm tracking-widest text-white group-hover:neon-text-blue transition-all duration-300">
              AEGIS<span className="text-neon-blue group-hover:text-neon-green">VIEW</span>
            </span>
            <div className="text-[9px] font-mono text-white/30 tracking-[3px]">AI SENTINEL</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path
            return (
              <Link key={link.path} to={link.path} className="relative group px-4 py-2">
                <span className={`font-orbitron text-xs tracking-widest font-medium transition-colors duration-300 ${isActive ? 'text-neon-blue' : 'text-white/50 group-hover:text-white'}`}>
                  {link.label}
                </span>
                {/* Glow underline */}
                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-neon-blue transition-all duration-300 ${isActive ? 'w-full shadow-neon-blue' : 'w-0 group-hover:w-3/4'}`} />
              </Link>
            )
          })}
        </div>

        {/* Status + CTA */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="live-dot" />
            <span className="font-mono text-xs text-neon-green tracking-widest">LIVE</span>
          </div>
          <Link to="/scan">
            <button className="btn-cyber text-xs py-2 px-5">
              SCAN NOW
            </button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white/60 hover:text-neon-blue transition-colors p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <div className={`w-5 h-0.5 bg-current mb-1 transition-all ${mobileOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <div className={`w-5 h-0.5 bg-current mb-1 transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-0.5 bg-current transition-all ${mobileOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-neon-blue/10 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`block font-orbitron text-xs tracking-widest py-2 ${location.pathname === link.path ? 'text-neon-blue' : 'text-white/50'}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
