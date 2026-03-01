import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { bootMessages, desktopConfig, personalInfo } from '../data/portfolio'

const BootScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('bios') // 'bios' | 'loading' | 'welcome'
  const [currentMessages, setCurrentMessages] = useState([])
  const [showCursor, setShowCursor] = useState(true)

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => setShowCursor(prev => !prev), 500)
    return () => clearInterval(interval)
  }, [])

  // Phase transitions
  useEffect(() => {
    // BIOS phase
    const biosTimer = setTimeout(() => setPhase('loading'), 2000)
    return () => clearTimeout(biosTimer)
  }, [])

  // Loading phase
  useEffect(() => {
    if (phase !== 'loading') return

    let messageIndex = 0
    const messageInterval = setInterval(() => {
      if (messageIndex < bootMessages.length) {
        setCurrentMessages(prev => [...prev, bootMessages[messageIndex]])
        messageIndex++
      } else {
        clearInterval(messageInterval)
        setTimeout(() => setPhase('welcome'), 500)
      }
    }, 350)

    const progressInterval = setInterval(() => {
      setProgress(prev => Math.min(prev + Math.random() * 15, 100))
    }, 250)

    return () => {
      clearInterval(messageInterval)
      clearInterval(progressInterval)
    }
  }, [phase])

  // Welcome phase - complete
  useEffect(() => {
    if (phase === 'welcome') {
      const timer = setTimeout(onComplete, 1500)
      return () => clearTimeout(timer)
    }
  }, [phase, onComplete])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="w-full h-full bg-os-black flex items-center justify-center overflow-hidden relative"
      >
        {/* Scanline effect */}
        <div className="absolute inset-0 pointer-events-none scanlines opacity-20" />

        {/* BIOS Phase */}
        {phase === 'bios' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-2xl p-8 font-pixel text-sm"
          >
            <p className="text-os-gray mb-2">{desktopConfig.osName} BIOS v2.0</p>
            <p className="text-os-gray mb-4">Copyright (C) 2024 {personalInfo.name}</p>
            <p className="text-os-white mb-1">CPU: Creative-Mind Processor @ 3.2GHz</p>
            <p className="text-os-white mb-1">Memory: 16GB Creativity RAM</p>
            <p className="text-os-white mb-4">Detecting primary drive... Portfolio SSD (500GB)</p>
            <p className="text-green-400">
              Press DEL to enter Setup{showCursor && '█'}
            </p>
          </motion.div>
        )}

        {/* Loading Phase */}
        {phase === 'loading' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-lg p-8"
          >
            {/* Logo */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="inline-block"
              >
                <div className="grid grid-cols-2 gap-1 w-16 h-16 mx-auto mb-4">
                  <motion.div 
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                    className="bg-red-500" 
                  />
                  <motion.div 
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                    className="bg-green-500" 
                  />
                  <motion.div 
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
                    className="bg-blue-500" 
                  />
                  <motion.div 
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                    className="bg-yellow-500" 
                  />
                </div>
                <h1 className="text-os-white font-pixel text-2xl">{desktopConfig.osName}</h1>
              </motion.div>
            </div>

            {/* Boot messages */}
            <div className="mb-6 h-40 overflow-hidden font-pixel text-sm">
              {currentMessages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 mb-1"
                >
                  <span className="text-green-400">[OK]</span>
                  <span className="text-os-white">{msg}</span>
                </motion.div>
              ))}
            </div>

            {/* Progress bar */}
            <div className="progress-bar w-full">
              <motion.div
                className="progress-bar-fill relative overflow-hidden"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
              >
                {/* Shimmer effect */}
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
              </motion.div>
            </div>
            <p className="text-os-white font-pixel text-center mt-3 text-sm">
              Loading... {Math.round(Math.min(progress, 100))}%
            </p>
          </motion.div>
        )}

        {/* Welcome Phase */}
        {phase === 'welcome' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <motion.div
              animate={{ 
                boxShadow: [
                  '0 0 20px rgba(0, 128, 255, 0.3)',
                  '0 0 40px rgba(0, 128, 255, 0.6)',
                  '0 0 20px rgba(0, 128, 255, 0.3)',
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block p-8 rounded bg-os-navy border-2 border-blue-400"
            >
              <h1 className="text-os-white font-pixel text-3xl mb-2">
                Welcome to {desktopConfig.osName}
              </h1>
              <p className="text-blue-300 font-pixel">
                {personalInfo.name}'s Portfolio
              </p>
            </motion.div>
            
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-os-gray font-pixel mt-6"
            >
              Starting desktop...
            </motion.p>
          </motion.div>
        )}

        {/* CRT vignette effect */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
      </motion.div>
    </AnimatePresence>
  )
}

export default BootScreen
