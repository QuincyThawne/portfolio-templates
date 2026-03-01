import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { errorMessages, personalInfo } from '../../data/portfolio'

const BSOD = ({ onDismiss }) => {
  const [showRestart, setShowRestart] = useState(false)
  const [glitching, setGlitching] = useState(true)

  useEffect(() => {
    // Glitch effect on mount
    const glitchTimer = setTimeout(() => setGlitching(false), 500)
    // Show restart option after delay
    const restartTimer = setTimeout(() => setShowRestart(true), 3000)

    return () => {
      clearTimeout(glitchTimer)
      clearTimeout(restartTimer)
    }
  }, [])

  const randomError = errorMessages[Math.floor(Math.random() * errorMessages.length)]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] overflow-hidden"
        style={{ backgroundColor: '#0000AA' }}
      >
        {/* Glitch overlay */}
        {glitching && (
          <motion.div
            className="absolute inset-0"
            animate={{
              backgroundColor: ['#0000AA', '#000000', '#0000AA', '#FFFFFF', '#0000AA'],
            }}
            transition={{ duration: 0.5 }}
          />
        )}

        <div className="h-full w-full flex items-center justify-center p-8 font-mono text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="max-w-2xl text-sm"
            style={{ textShadow: '2px 2px 0 #000080' }}
          >
            {/* Title */}
            <div className="text-center mb-8">
              <div className="inline-block bg-gray-300 text-blue-900 px-4 py-1 font-bold">
                {personalInfo.name}'s Portfolio
              </div>
            </div>

            {/* Error message */}
            <p className="mb-4">
              A fatal exception has occurred at 0x{Math.random().toString(16).substr(2, 8).toUpperCase()}
            </p>

            <p className="mb-4">
              {randomError}
            </p>

            <p className="mb-4">
              * This is actually an Easter egg, not a real error! 🎉
            </p>

            <p className="mb-4">
              * If this were a real BSOD, you would need to turn off your computer.
            </p>

            <p className="mb-4">
              * Since it's not, you can just press any key or click to continue exploring the portfolio.
            </p>

            {/* Technical details */}
            <div className="mt-8 text-xs opacity-75">
              <p>Technical information:</p>
              <p className="mt-2">
                *** STOP: 0x{Math.random().toString(16).substr(2, 8).toUpperCase()} 
                (0x{Math.random().toString(16).substr(2, 8).toUpperCase()}, 
                0x{Math.random().toString(16).substr(2, 8).toUpperCase()}, 
                0x{Math.random().toString(16).substr(2, 8).toUpperCase()}, 
                0x{Math.random().toString(16).substr(2, 8).toUpperCase()})
              </p>
              <p className="mt-2">
                *** PORTFOLIO.SYS - Amazing Developer Exception
              </p>
            </div>

            {/* Restart prompt */}
            <AnimatePresence>
              {showRestart && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-8"
                >
                  <motion.p
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-center"
                  >
                    Press any key or click to continue...
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Hidden message */}
            <div className="mt-8 text-center opacity-50 text-xs">
              <p>Fun fact: Real BSODs are caused by critical system errors.</p>
              <p>This one is caused by too much awesomeness. 💪</p>
            </div>
          </motion.div>
        </div>

        {/* Scanline effect */}
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)',
          }}
        />

        {/* Click/key handler */}
        {showRestart && (
          <button
            onClick={onDismiss}
            onKeyDown={onDismiss}
            className="absolute inset-0 cursor-pointer opacity-0"
            autoFocus
          >
            Dismiss
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  )
}

export default BSOD
