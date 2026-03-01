import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { identity, terminalConfig } from '../data/portfolio'

const StatusBar = () => {
  const [time, setTime] = useState(new Date())
  const [stats, setStats] = useState({
    cpu: Math.floor(Math.random() * 30) + 10,
    mem: Math.floor(Math.random() * 40) + 30,
    net: Math.floor(Math.random() * 100),
  })

  useEffect(() => {
    const timeInterval = setInterval(() => {
      setTime(new Date())
    }, 1000)

    const statsInterval = setInterval(() => {
      setStats({
        cpu: Math.floor(Math.random() * 30) + 10,
        mem: Math.floor(Math.random() * 40) + 30,
        net: Math.floor(Math.random() * 100),
      })
    }, 2000)

    return () => {
      clearInterval(timeInterval)
      clearInterval(statsInterval)
    }
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-0 right-0 z-50 h-8 bg-terminal-dark-green/80 backdrop-blur border-b border-terminal-green/30 flex items-center justify-between px-2 sm:px-4 font-mono text-xs"
    >
      {/* Left section */}
      <div className="flex items-center gap-2 sm:gap-4">
        <span className="text-terminal-green glow">⚡ {identity.name}.DEV</span>
        <span className="text-terminal-green/50 hidden md:block">|</span>
        <span className="text-terminal-amber hidden md:block">
          CPU: {stats.cpu}%
        </span>
        <span className="text-terminal-cyan hidden lg:block">
          MEM: {stats.mem}%
        </span>
      </div>

      {/* Center section */}
      <div className="flex items-center gap-2">
        <span className="text-terminal-green animate-pulse">●</span>
        <span className="text-terminal-green/70 hidden sm:inline">SECURE CONNECTION</span>
        <span className="text-terminal-green/70 sm:hidden">SECURE</span>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2 sm:gap-4">
        <span className="text-terminal-purple hidden lg:block">
          ↓{stats.net} KB/s
        </span>
        <span className="text-terminal-green/50 hidden md:block">|</span>
        <span className="text-terminal-green tabular-nums text-[10px] sm:text-xs">
          {formatTime(time)}
        </span>
      </div>
    </motion.div>
  )
}

export default StatusBar
