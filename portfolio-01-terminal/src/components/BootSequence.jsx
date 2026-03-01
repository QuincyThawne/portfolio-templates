import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ASCII_LOGO, terminalConfig } from '../data/portfolio'

// Use boot messages from portfolio config
const bootMessages = terminalConfig.bootMessages

const BootSequence = () => {
  const [visibleMessages, setVisibleMessages] = useState([])
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    bootMessages.forEach((msg, index) => {
      setTimeout(() => {
        setVisibleMessages(prev => [...prev, msg])
      }, msg.delay)
    })

    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 500)

    return () => clearInterval(cursorInterval)
  }, [])

  const getStatusColor = (status) => {
    switch (status) {
      case 'ok': return 'text-terminal-green'
      case 'warn': return 'text-terminal-amber'
      case 'error': return 'text-terminal-red'
      case 'info': return 'text-terminal-cyan'
      default: return 'text-terminal-green'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 bg-terminal-bg p-4 sm:p-8 overflow-hidden font-mono"
    >
      <div className="max-w-4xl mx-auto">
        {/* ASCII Art Logo */}
        <motion.pre 
          className="text-terminal-green text-xs sm:text-sm mb-6 glow ascii-reveal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
{ASCII_LOGO}
          <span className="text-terminal-cyan">                                    [ DEV TERMINAL ]</span>
        </motion.pre>

        {/* Boot messages */}
        <div className="space-y-1">
          {visibleMessages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.1 }}
              className={`text-xs sm:text-sm ${msg.glow ? 'glow text-terminal-green' : getStatusColor(msg.status)}`}
            >
              {msg.text}
            </motion.div>
          ))}
          
          {/* Blinking cursor */}
          <span className={`text-terminal-green ${showCursor ? 'opacity-100' : 'opacity-0'}`}>
            ▋
          </span>
        </div>
      </div>

      {/* Enhanced Progress bar */}
      <div className="absolute bottom-8 left-8 right-8">
        <div className="flex justify-between text-xs text-terminal-green/50 mb-2">
          <span>SYSTEM INITIALIZATION</span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {Math.round((visibleMessages.length / bootMessages.length) * 100)}%
          </motion.span>
        </div>
        <div className="h-2 bg-terminal-dark-green rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 3.5, ease: 'linear' }}
            className="h-full bg-gradient-to-r from-terminal-green to-terminal-cyan relative"
            style={{
              boxShadow: '0 0 10px #00ff41, 0 0 20px #00ff41',
            }}
          >
            {/* Animated shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            />
          </motion.div>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="font-mono text-terminal-green text-xs"
          >
            {['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'][visibleMessages.length % 10]}
          </motion.span>
          <p className="text-xs text-terminal-green/50">
            Initializing secure environment...
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default BootSequence
