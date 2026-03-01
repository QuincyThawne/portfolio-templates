/**
 * useComicEffect Hook
 * ====================
 * Provides comic-style visual effects on interaction.
 */

import { useState, useCallback } from 'react'

export const useComicEffect = () => {
  const [isShaking, setIsShaking] = useState(false)
  const [effectPosition, setEffectPosition] = useState({ x: 0, y: 0 })
  const [showEffect, setShowEffect] = useState(false)

  const triggerShake = useCallback((duration = 300) => {
    setIsShaking(true)
    setTimeout(() => setIsShaking(false), duration)
  }, [])

  const triggerPow = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setEffectPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
    setShowEffect(true)
    setTimeout(() => setShowEffect(false), 500)
  }, [])

  const shakeStyle = isShaking
    ? {
        animation: 'comic-shake 0.1s ease-in-out infinite',
      }
    : {}

  return {
    isShaking,
    triggerShake,
    shakeStyle,
    effectPosition,
    showEffect,
    triggerPow,
  }
}

export default useComicEffect
