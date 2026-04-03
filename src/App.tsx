import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import ScanDashboard from './pages/ScanDashboard'
import Report from './pages/Report'
import History from './pages/History'

const pageVariants = {
  initial: { opacity: 0, y: 24, filter: 'blur(4px)' },
  in: { opacity: 1, y: 0, filter: 'blur(0px)' },
  out: { opacity: 0, y: -24, filter: 'blur(4px)' },
}

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5,
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
        className="min-h-screen"
      >
        <Routes location={location}>
          <Route path="/" element={<Landing />} />
          <Route path="/scan" element={<ScanDashboard />} />
          <Route path="/report" element={<Report />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Global overlay effects */}
      <div className="noise-overlay" />
      <div className="scanlines" />
      <div className="grid-bg" />

      <div className="relative z-10">
        <Navbar />
        <AnimatedRoutes />
      </div>
    </BrowserRouter>
  )
}
