import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { siteConfig } from '../data/portfolio.config'
import { panelRevealTop } from '../utils/motion'

const TopBar = () => {
  const [time, setTime] = useState(new Date())
  const { identity, branding, topBar } = siteConfig

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div 
      className="flex justify-between items-center px-6 py-3 border-b border-ship-border"
      {...panelRevealTop(0.2)}
    >
      {/* Left Section */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🚀</span>
          <div>
            <h1 className="font-mono text-lg font-bold text-glow">{branding.title}</h1>
            <p className="text-xs text-ship-muted">{branding.subtitle}</p>
          </div>
        </div>

        {/* Status LEDs */}
        <div className="flex items-center gap-4">
          {topBar.statuses.map((status) => (
            <div key={status.label} className="system-status">
              <div className={`led ${status.active ? 'active' : ''}`} />
              <span>{status.label}</span>
              <span className="value">{status.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Center Section */}
      <div className="text-center">
        <div className="data-display">
          <span className="font-mono text-sm">
            {time.toLocaleTimeString('en-US', { hour12: false })}
          </span>
          <span className="mx-3 text-ship-muted">|</span>
          <span className="font-mono text-sm">
            {time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        <div className="system-status">
          <span>MISSION:</span>
          <span className="value">{branding.mission}</span>
        </div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-ship-glow to-ship-glowAlt flex items-center justify-center font-mono font-bold">
          {identity.initials}
        </div>
      </div>
    </motion.div>
  )
}

export default TopBar
