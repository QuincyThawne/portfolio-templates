import { useState, useEffect, useCallback, useRef } from 'react'

/**
 * MAGNETIC EFFECT HOOK
 * Creates a magnetic attraction effect on hover.
 * Used for buttons, links, and interactive elements.
 */
export const useMagnetic = (strength = 0.3) => {
  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return
    
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    const deltaX = (e.clientX - centerX) * strength
    const deltaY = (e.clientY - centerY) * strength
    
    setPosition({ x: deltaX, y: deltaY })
  }, [strength])

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 })
  }, [])

  return {
    ref,
    position,
    handlers: {
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
    style: {
      transform: `translate(${position.x}px, ${position.y}px)`,
      transition: position.x === 0 && position.y === 0 
        ? 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)' 
        : 'none',
    },
  }
}

export default useMagnetic
