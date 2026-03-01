import { useState, useEffect } from 'react'

/**
 * MOUSE PARALLAX HOOK
 * Creates reactive movement based on mouse position.
 * Perfect for floating orbs and aurora effects.
 */
export const useMouseParallax = (sensitivity = 0.5) => {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [normalized, setNormalized] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100
      const y = (e.clientY / window.innerHeight) * 100
      
      setPosition({ x, y })
      setNormalized({
        x: (e.clientX / window.innerWidth - 0.5) * sensitivity * 100,
        y: (e.clientY / window.innerHeight - 0.5) * sensitivity * 100,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [sensitivity])

  return { position, normalized }
}

export default useMouseParallax
