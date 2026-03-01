/**
 * useMagnetic Hook
 * Adds magnetic cursor attraction effect to elements.
 */
import { useRef, useEffect, useState } from 'react'

export function useMagnetic(options = {}) {
  const {
    strength = 0.3,
    threshold = 100,
    ease = 0.15,
    disabled = false,
  } = options

  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const animationRef = useRef(null)
  const targetRef = useRef({ x: 0, y: 0 })
  const currentRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (disabled || !ref.current) return

    const element = ref.current

    const handleMouseMove = (e) => {
      const rect = element.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const distanceX = e.clientX - centerX
      const distanceY = e.clientY - centerY
      const distance = Math.hypot(distanceX, distanceY)

      if (distance < threshold) {
        targetRef.current = {
          x: distanceX * strength,
          y: distanceY * strength,
        }
      } else {
        targetRef.current = { x: 0, y: 0 }
      }
    }

    const handleMouseLeave = () => {
      targetRef.current = { x: 0, y: 0 }
    }

    const animate = () => {
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * ease
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * ease

      setPosition({
        x: currentRef.current.x,
        y: currentRef.current.y,
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()
    window.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      cancelAnimationFrame(animationRef.current)
      window.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [strength, threshold, ease, disabled])

  return { ref, position }
}

export default useMagnetic
