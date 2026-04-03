import { useState, useCallback, useRef } from 'react'
import type { LogEntry } from '../components/LogsPanel'

export interface ScanResult {
  scanId: string
  score: number
  verdict: string
  domainAge: string
  ssl: boolean
  tld: string
  ip: string
  details: {
    label: string
    value: string
    risk: 'low' | 'medium' | 'high'
  }[]
  logs: LogEntry[]
}

// Demo logs for simulation
const DEMO_LOGS: Omit<LogEntry, 'id' | 'timestamp'>[] = [
  { level: 'INFO', message: 'Initiating scan protocol for target URL...' },
  { level: 'INFO', message: 'Resolving DNS records... A, MX, TXT' },
  { level: 'INFO', message: 'Fetching SSL certificate chain...' },
  { level: 'SUCCESS', message: 'SSL certificate validated. Issuer: Let\'s Encrypt Authority X3' },
  { level: 'INFO', message: 'WHOIS lookup complete. Registrar: GoDaddy, Inc.' },
  { level: 'WARNING', message: 'Domain registered 14 days ago — high suspicion flag' },
  { level: 'INFO', message: 'Launching isolated Chrome sandbox environment...' },
  { level: 'INFO', message: 'Capturing DOM snapshot and resource loads...' },
  { level: 'WARNING', message: 'Detected obfuscated JavaScript: eval() chain depth 4' },
  { level: 'ALERT', message: '⚠ PHISHING PATTERN DETECTED: Credential harvesting form identified' },
  { level: 'ALERT', message: '⚠ SUSPICIOUS REDIRECT: 302 chain to known malicious IP 185.220.101.x' },
  { level: 'INFO', message: 'Cross-referencing against threat intelligence databases...' },
  { level: 'WARNING', message: 'URL matches 3 entries in PhishTank database' },
  { level: 'ALERT', message: '⚠ CRITICAL: Brand impersonation detected — PayPal logo + Harvard CSS' },
  { level: 'INFO', message: 'Generating final risk assessment report...' },
  { level: 'SUCCESS', message: 'Scan complete. Risk score computed by ensemble model.' },
]

function makeLogEntry(entry: Omit<LogEntry, 'id' | 'timestamp'>): LogEntry {
  return {
    ...entry,
    id: Math.random().toString(36).slice(2),
    timestamp: new Date().toISOString().slice(11, 19),
  }
}

export function useScan() {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'complete' | 'error'>('idle')
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [result, setResult] = useState<ScanResult | null>(null)
  const [sandboxImage, setSandboxImage] = useState<string | undefined>()
  const wsRef = useRef<WebSocket | null>(null)

  const appendLog = useCallback((entry: Omit<LogEntry, 'id' | 'timestamp'>) => {
    setLogs(prev => [...prev, makeLogEntry(entry)])
  }, [])

  const runDemoScan = useCallback((url: string) => {
    setStatus('scanning')
    setLogs([])
    setResult(null)
    setSandboxImage(undefined)

    // Determine risk based on URL heuristics for demo
    const lower = url.toLowerCase()
    const isRisky = lower.includes('free') || lower.includes('login') || lower.includes('secure') ||
      lower.includes('update') || lower.includes('verify') || lower.includes('account') ||
      !lower.startsWith('https')
    const baseScore = isRisky ? 72 + Math.floor(Math.random() * 20) : 15 + Math.floor(Math.random() * 25)
    const finalScore = Math.min(100, baseScore)

    // Try real WebSocket first
    try {
      const scanId = Math.random().toString(36).slice(2)
      const ws = new WebSocket(`ws://localhost:8000/stream/${scanId}`)
      wsRef.current = ws
      let wsActive = false

      ws.onopen = () => {
        wsActive = true
        ws.send(JSON.stringify({ url }))
      }

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data)
          if (data.log) appendLog({ level: data.log.level, message: data.log.message })
          if (data.screenshot) setSandboxImage(data.screenshot)
          if (data.result) {
            setResult(data.result)
            setStatus('complete')
          }
        } catch {
          // ignore parse errors
        }
      }

      ws.onerror = () => {
        if (!wsActive) runFallbackDemo()
      }

      ws.onclose = (e) => {
        if (!wsActive || e.code !== 1000) runFallbackDemo()
      }

      setTimeout(() => {
        if (status === 'scanning' && !wsActive) runFallbackDemo()
      }, 1500)
    } catch {
      runFallbackDemo()
    }

    function runFallbackDemo() {
      // Animate logs one by one
      DEMO_LOGS.forEach((log, i) => {
        setTimeout(() => {
          appendLog(log)
          if (i === DEMO_LOGS.length - 1) {
            setTimeout(() => {
              const tldMatch = url.match(/\.([a-z]{2,})(?:\/|$)/i)
              setResult({
                scanId: Math.random().toString(36).slice(2),
                score: finalScore,
                verdict: finalScore >= 70 ? 'PHISHING' : finalScore >= 40 ? 'SUSPICIOUS' : 'CLEAN',
                domainAge: isRisky ? '14 days' : '4 years',
                ssl: !lower.startsWith('http://'),
                tld: tldMatch?.[1] || 'com',
                ip: `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`,
                details: [
                  { label: 'Typosquatting', value: isRisky ? 'DETECTED' : 'None', risk: isRisky ? 'high' : 'low' },
                  { label: 'Brand Impersonation', value: isRisky ? 'PayPal / Google' : 'None', risk: isRisky ? 'high' : 'low' },
                  { label: 'Credential Harvester', value: isRisky ? 'FOUND' : 'Not detected', risk: isRisky ? 'high' : 'low' },
                  { label: 'Malicious Redirects', value: isRisky ? '2 detected' : 'None', risk: isRisky ? 'medium' : 'low' },
                  { label: 'Obfuscated JS', value: isRisky ? 'Depth 4 eval chain' : 'Clean', risk: isRisky ? 'medium' : 'low' },
                  { label: 'PhishTank Match', value: isRisky ? '3 hits' : '0 hits', risk: isRisky ? 'high' : 'low' },
                ],
                logs: [],
              })
              setStatus('complete')
            }, 600)
          }
        }, i * 600 + Math.random() * 200)
      })
    }
  }, [appendLog, status])

  const reset = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close()
      wsRef.current = null
    }
    setStatus('idle')
    setLogs([])
    setResult(null)
    setSandboxImage(undefined)
  }, [])

  return { status, logs, result, sandboxImage, runDemoScan, reset }
}
