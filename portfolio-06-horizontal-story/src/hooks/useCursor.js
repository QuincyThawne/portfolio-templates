import { useState, useEffect, useCallback } from 'react'

/**
 * CUSTOM CURSOR HOOK
 * Creates a smooth, GPU-accelerated custom cursor with state variants.
 */
export const useCursor = () => {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })
  const [cursorVariant, setCursorVariant] = useState('default')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    let rafId = null
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    
    const lerp = (start, end, factor) => start + (end - start) * factor
    
    const animate = () => {
      currentX = lerp(currentX, targetX, 0.15)
      currentY = lerp(currentY, targetY, 0.15)
      
      setCursorPosition({ x: currentX, y: currentY })
      rafId = requestAnimationFrame(animate)
    }

    const handleMouseMove = (e) => {
      targetX = e.clientX
      targetY = e.clientY
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      cancelAnimationFrame(rafId)
    }
  }, [])

  const cursorEnter = useCallback((variant = 'hover') => {
    setCursorVariant(variant)
  }, [])

  const cursorLeave = useCallback(() => {
    setCursorVariant('default')
  }, [])

  return {
    cursorPosition,
    cursorVariant,
    isVisible,
    cursorEnter,
    cursorLeave,
  }
}

export default useCursor
