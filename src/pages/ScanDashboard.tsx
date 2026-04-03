import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import URLInput from '../components/URLInput'
import RiskCard from '../components/RiskCard'
import SandboxViewer from '../components/SandboxViewer'
import LogsPanel from '../components/LogsPanel'
import StatusIndicator from '../components/StatusIndicator'
import AnimatedButton from '../components/AnimatedButton'
import { useScan } from '../hooks/useScan'

export default function ScanDashboard() {
  const navigate = useNavigate()
  const { status, logs, result, sandboxImage, runDemoScan, reset } = useScan()
  const [currentUrl, setCurrentUrl] = useState('')

  const handleScan = (url: string) => {
    setCurrentUrl(url)
    runDemoScan(url)
  }

  const handleDownloadReport = () => {
    navigate('/report', { state: { result, logs, url: currentUrl } })
  }

  return (
    <div className="relative min-h-screen pt-20 pb-12 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="font-mono text-[10px] text-neon-blue/50 tracking-[5px] mb-1">AEGISVIEW AI / SCAN MODULE</div>
            <h1 className="font-orbitron font-black text-2xl md:text-3xl text-white">
              Threat <span className="neon-text-blue">Scanner</span>
            </h1>
          </motion.div>

          <div className="flex items-center gap-4">
            <StatusIndicator status={status} />
            {status !== 'idle' && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={reset}
                className="btn-cyber text-[11px] py-1.5 px-4 border-white/20 text-white/40 hover:text-white hover:border-white/50"
              >
                RESET
              </motion.button>
            )}
          </div>
        </div>

        {/* URL Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-8"
        >
          <URLInput onScan={handleScan} isScanning={status === 'scanning'} />
        </motion.div>

        {/* Main Grid: Risk Engine + Sandbox Viewer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="grid lg:grid-cols-2 gap-5 mb-5"
        >
          {/* Left: Risk Engine */}
          <RiskCard
            score={result?.score ?? 0}
            isAnimating={status === 'complete'}
            domainAge={result?.domainAge}
            ssl={result?.ssl}
            tld={result?.tld}
            ipInfo={result?.ip}
          />

          {/* Right: Sandbox Viewer */}
          <SandboxViewer
            imageBase64={sandboxImage}
            url={currentUrl || undefined}
            isActive={status === 'scanning' || status === 'complete'}
          />
        </motion.div>

        {/* Logs Panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mb-5"
        >
          <LogsPanel logs={logs} isStreaming={status === 'scanning'} />
        </motion.div>

        {/* Bottom Action Bar */}
        {status === 'complete' && result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass-panel p-5 border border-neon-green/10"
          >
            {/* Verdict */}
            <div className="flex items-center gap-4">
              <div className={`w-3 h-3 rounded-full ${
                result.verdict === 'PHISHING' ? 'bg-neon-red shadow-neon-red animate-pulse' :
                result.verdict === 'SUSPICIOUS' ? 'bg-yellow-400 animate-pulse' :
                'bg-neon-green shadow-neon-green'
              }`} />
              <div>
                <div className="font-mono text-[10px] text-white/30 tracking-widest">FINAL VERDICT</div>
                <div className={`font-orbitron font-black text-xl tracking-widest ${
                  result.verdict === 'PHISHING' ? 'text-neon-red' :
                  result.verdict === 'SUSPICIOUS' ? 'text-yellow-400' :
                  'text-neon-green'
                }`}>
                  {result.verdict}
                </div>
              </div>
            </div>

            {/* Detail strip */}
            <div className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-white/30">
              <span>Scan ID: <span className="text-neon-blue/60">{result.scanId.toUpperCase()}</span></span>
              <span>Score: <span className={result.score >= 70 ? 'text-neon-red' : result.score >= 40 ? 'text-yellow-400' : 'text-neon-green'}>{result.score}/100</span></span>
              <span>Logs: <span className="text-white/50">{logs.length}</span></span>
            </div>

            {/* Download button */}
            <AnimatedButton
              variant="success"
              size="md"
              onClick={handleDownloadReport}
              id="download-report-btn"
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
              }
            >
              VIEW FULL REPORT
            </AnimatedButton>
          </motion.div>
        )}

        {/* Detection Matrix (shows when scanning/complete) */}
        {result && result.details.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-5 glass-panel p-5"
          >
            <div className="font-orbitron text-xs text-white/40 tracking-widest mb-4">DETECTION MATRIX</div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {result.details.map((d) => (
                <div key={d.label}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg border hover-lift cursor-default transition-all duration-300 ${
                    d.risk === 'high' ? 'border-neon-red/30 bg-neon-red/5 hover:border-neon-red/60' :
                    d.risk === 'medium' ? 'border-yellow-400/30 bg-yellow-400/5 hover:border-yellow-400/60' :
                    'border-neon-green/30 bg-neon-green/5 hover:border-neon-green/60'
                  }`}>
                  <span className="font-mono text-xs text-white/50">{d.label}</span>
                  <span className={`font-orbitron text-xs font-bold ${
                    d.risk === 'high' ? 'text-neon-red' :
                    d.risk === 'medium' ? 'text-yellow-400' :
                    'text-neon-green'
                  }`}>{d.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
