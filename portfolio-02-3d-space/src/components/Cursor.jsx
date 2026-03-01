import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'

const Cursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isPointer, setIsPointer] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const [trail, setTrail] = useState([])
  const trailLength = 8

  useEffect(() => {
    const handleMouseMove = (e) => {
      const newPos = { x: e.clientX, y: e.clientY }
      setPosition(newPos)
      
      // Update trail
      setTrail(prev => {
        const newTrail = [newPos, ...prev.slice(0, trailLength - 1)]
        return newTrail
      })
    }

    const handleCursorChange = () => {
      setIsPointer(document.body.style.cursor === 'pointer')
    }

    const handleMouseLeave = () => setIsHidden(true)
    const handleMouseEnter = () => setIsHidden(false)

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)
    
    // Check cursor style periodically
    const interval = setInterval(handleCursorChange, 100)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
      clearInterval(interval)
    }
  }, [])

  // Hide on mobile/touch devices
  const isTouchDevice = typeof window !== 'undefined' && 'ontouchstart' in window

  if (isTouchDevice) return null

  return (
    <>
      {/* Trail particles */}
      {trail.map((pos, index) => (
        <motion.div
          key={index}
          className="fixed pointer-events-none z-[9998]"
          style={{
            left: pos.x - 3,
            top: pos.y - 3,
            opacity: (trailLength - index) / trailLength * 0.5,
          }}
          animate={{
            scale: (trailLength - index) / trailLength * 0.8,
          }}
          transition={{ duration: 0.1 }}
        >
          <div 
            className="w-1.5 h-1.5 rounded-full"
            style={{
              background: `linear-gradient(135deg, #7c3aed, #ec4899)`,
            }}
          />
        </motion.div>
      ))}

      {/* Main cursor */}
      <motion.div
        className="fixed pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: position.x - 10,
          y: position.y - 10,
          scale: isPointer ? 1.5 : 1,
          opacity: isHidden ? 0 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
        }}
      >
        <div 
          className={`w-5 h-5 rounded-full border-2 border-white transition-all duration-200 ${
            isPointer ? 'bg-white/30' : ''
          }`}
        />
      </motion.div>

      {/* Trailing dot */}
      <motion.div
        className="fixed pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: position.x - 2,
          y: position.y - 2,
          opacity: isHidden ? 0 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 20,
        }}
      >
        <div className="w-1 h-1 rounded-full bg-white" />
      </motion.div>

      {/* Click ripple effect */}
      {isPointer && (
        <motion.div
          className="fixed pointer-events-none z-[9997]"
          animate={{
            x: position.x - 20,
            y: position.y - 20,
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 25,
          }}
        >
          <motion.div
            className="w-10 h-10 rounded-full border border-void-purple/50"
            animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        </motion.div>
      )}
    </>
  )
}

export default Cursor
