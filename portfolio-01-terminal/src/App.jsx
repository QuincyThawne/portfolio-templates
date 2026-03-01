import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import MatrixRain from './components/MatrixRain'
import Terminal from './components/Terminal'
import BootSequence from './components/BootSequence'
import StatusBar from './components/StatusBar'
import ParticleNetwork from './components/ParticleNetwork'

function App() {
  const [isBooted, setIsBooted] = useState(false)
  const [showTerminal, setShowTerminal] = useState(false)

  useEffect(() => {
    // Simulate boot sequence
    const bootTimer = setTimeout(() => {
      setIsBooted(true)
      setTimeout(() => setShowTerminal(true), 500)
    }, 4000)

    return () => clearTimeout(bootTimer)
  }, [])

  return (
    <div className="relative min-h-screen bg-terminal-bg crt">
      {/* Scanlines overlay */}
      <div className="scanlines" />
      
      {/* Particle network background - interactive */}
      <ParticleNetwork opacity={0.25} />
      
      {/* Matrix rain background */}
      <MatrixRain />
      
      {/* Boot sequence */}
      <AnimatePresence>
        {!isBooted && <BootSequence />}
      </AnimatePresence>
      
      {/* Main terminal */}
      <AnimatePresence>
        {showTerminal && (
          <>
            <StatusBar />
            <Terminal />
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
