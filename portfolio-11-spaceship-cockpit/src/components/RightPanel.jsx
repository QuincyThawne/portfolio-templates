import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { siteConfig } from '../data/portfolio.config'
import { panelRevealRight, itemReveal } from '../utils/motion'

const RightPanel = () => {
  const [cpuUsage, setCpuUsage] = useState(42)
  const [memUsage, setMemUsage] = useState(68)
  const { systems } = siteConfig

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(prev => Math.max(20, Math.min(80, prev + (Math.random() - 0.5) * 10)))
      setMemUsage(prev => Math.max(40, Math.min(90, prev + (Math.random() - 0.5) * 5)))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div 
      className="w-64 panel p-4 flex flex-col"
      {...panelRevealRight(0.5)}
    >
      <h2 className="font-mono text-xs text-ship-muted mb-4 uppercase tracking-wider">
        System Status
      </h2>

      {/* Radar Display */}
      <div className="radar w-32 h-32 mx-auto mb-4">
        <div className="radar-sweep" />
        {/* Blips */}
        <div className="absolute top-6 left-8 w-2 h-2 rounded-full bg-ship-glow animate-pulse" />
        <div className="absolute bottom-8 right-10 w-2 h-2 rounded-full bg-ship-glowAlt animate-pulse" />
        <div className="absolute top-12 right-6 w-1.5 h-1.5 rounded-full bg-ship-success animate-pulse" />
      </div>

      {/* System Metrics */}
      <div className="space-y-4">
        <div className="panel p-3">
          <div className="flex justify-between items-center mb-2">
            <span className="font-mono text-xs text-ship-muted">CPU LOAD</span>
            <span className="font-mono text-xs text-ship-glow">{cpuUsage.toFixed(0)}%</span>
          </div>
          <div className="progress-bar">
            <motion.div 
              className="progress-fill" 
              animate={{ width: `${cpuUsage}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <div className="panel p-3">
          <div className="flex justify-between items-center mb-2">
            <span className="font-mono text-xs text-ship-muted">MEMORY</span>
            <span className="font-mono text-xs text-ship-glow">{memUsage.toFixed(0)}%</span>
          </div>
          <div className="progress-bar">
            <motion.div 
              className="progress-fill" 
              animate={{ width: `${memUsage}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Status List */}
        <div className="panel p-3 space-y-2">
          <h3 className="font-mono text-xs text-ship-muted mb-2">ACTIVE SYSTEMS</h3>
          {systems.map((system, i) => (
            <motion.div 
              key={system.name}
              className="flex items-center justify-between text-xs"
              {...itemReveal(i, 0.7)}
            >
              <span className="text-ship-text">{system.name}</span>
              <div className={`led ${system.status}`} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Connection Status */}
      <div className="mt-auto pt-4">
        <div className="data-display text-center">
          <span className="text-ship-success">●</span>
          <span className="ml-2 font-mono text-xs">SECURE CONNECTION</span>
        </div>
      </div>
    </motion.div>
  )
}

export default RightPanel
