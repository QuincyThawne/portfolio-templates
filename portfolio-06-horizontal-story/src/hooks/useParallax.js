import { useRef, useEffect, useState } from 'react'

/**
 * PARALLAX HOOK
 * Creates scroll-linked parallax movement for elements.
 * Uses requestAnimationFrame for smooth 60fps animation.
 */
export const useParallax = (speed = 0.5, direction = 'y') => {
  const ref = useRef(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    let rafId = null
    let ticking = false

    const calculateOffset = () => {
      if (!ref.current) return

      const rect = ref.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const elementCenter = rect.top + rect.height / 2
      const viewportCenter = windowHeight / 2
      const distanceFromCenter = elementCenter - viewportCenter
      
      setOffset(distanceFromCenter * speed * -1)
      ticking = false
    }

    const handleScroll = () => {
      if (!ticking) {
        rafId = requestAnimationFrame(calculateOffset)
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    calculateOffset() // Initial calculation

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [speed])

  const style = {
    transform: direction === 'y' 
      ? `translateY(${offset}px)` 
      : direction === 'x'
        ? `translateX(${offset}px)`
        : `translate(${offset}px, ${offset}px)`,
    willChange: 'transform',
  }

  return { ref, offset, style }
}

export default useParallax
