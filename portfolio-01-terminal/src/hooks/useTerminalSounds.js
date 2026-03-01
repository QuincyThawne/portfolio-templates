import { useCallback, useRef } from 'react'

/**
 * Custom hook for terminal sound effects
 * Provides immersive audio feedback for terminal interactions
 */
export const useTerminalSounds = (enabled = true) => {
  const audioContextRef = useRef(null)

  const initAudio = useCallback(() => {
    if (!audioContextRef.current && typeof window !== 'undefined') {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)()
    }
    return audioContextRef.current
  }, [])

  const playKeypress = useCallback(() => {
    if (!enabled) return
    
    const ctx = initAudio()
    if (!ctx) return

    try {
      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()
      const filterNode = ctx.createBiquadFilter()

      oscillator.connect(filterNode)
      filterNode.connect(gainNode)
      gainNode.connect(ctx.destination)

      // Random pitch variation for organic feel
      oscillator.frequency.value = 600 + Math.random() * 400
      oscillator.type = 'square'
      
      filterNode.type = 'lowpass'
      filterNode.frequency.value = 2000
      
      gainNode.gain.setValueAtTime(0.03, ctx.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05)

      oscillator.start(ctx.currentTime)
      oscillator.stop(ctx.currentTime + 0.05)
    } catch (e) {
      // Silently fail if audio context issues
    }
  }, [enabled, initAudio])

  const playEnter = useCallback(() => {
    if (!enabled) return
    
    const ctx = initAudio()
    if (!ctx) return

    try {
      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(ctx.destination)

      // Two-tone "confirm" sound
      oscillator.frequency.setValueAtTime(400, ctx.currentTime)
      oscillator.frequency.setValueAtTime(600, ctx.currentTime + 0.05)
      oscillator.type = 'sine'
      
      gainNode.gain.setValueAtTime(0.08, ctx.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15)

      oscillator.start(ctx.currentTime)
      oscillator.stop(ctx.currentTime + 0.15)
    } catch (e) {
      // Silently fail
    }
  }, [enabled, initAudio])

  const playError = useCallback(() => {
    if (!enabled) return
    
    const ctx = initAudio()
    if (!ctx) return

    try {
      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(ctx.destination)

      // Low buzz for error
      oscillator.frequency.value = 150
      oscillator.type = 'sawtooth'
      
      gainNode.gain.setValueAtTime(0.06, ctx.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2)

      oscillator.start(ctx.currentTime)
      oscillator.stop(ctx.currentTime + 0.2)
    } catch (e) {
      // Silently fail
    }
  }, [enabled, initAudio])

  const playSuccess = useCallback(() => {
    if (!enabled) return
    
    const ctx = initAudio()
    if (!ctx) return

    try {
      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(ctx.destination)

      // Rising tone for success
      oscillator.frequency.setValueAtTime(300, ctx.currentTime)
      oscillator.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.1)
      oscillator.type = 'sine'
      
      gainNode.gain.setValueAtTime(0.05, ctx.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15)

      oscillator.start(ctx.currentTime)
      oscillator.stop(ctx.currentTime + 0.15)
    } catch (e) {
      // Silently fail
    }
  }, [enabled, initAudio])

  const playBoot = useCallback(() => {
    if (!enabled) return
    
    const ctx = initAudio()
    if (!ctx) return

    try {
      // Boot sequence sound - series of beeps
      const frequencies = [200, 300, 400, 600, 800]
      
      frequencies.forEach((freq, i) => {
        const oscillator = ctx.createOscillator()
        const gainNode = ctx.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(ctx.destination)

        oscillator.frequency.value = freq
        oscillator.type = 'sine'
        
        const startTime = ctx.currentTime + i * 0.08
        gainNode.gain.setValueAtTime(0, startTime)
        gainNode.gain.linearRampToValueAtTime(0.04, startTime + 0.02)
        gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + 0.07)

        oscillator.start(startTime)
        oscillator.stop(startTime + 0.08)
      })
    } catch (e) {
      // Silently fail
    }
  }, [enabled, initAudio])

  const playTabComplete = useCallback(() => {
    if (!enabled) return
    
    const ctx = initAudio()
    if (!ctx) return

    try {
      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(ctx.destination)

      oscillator.frequency.value = 1200
      oscillator.type = 'sine'
      
      gainNode.gain.setValueAtTime(0.03, ctx.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03)

      oscillator.start(ctx.currentTime)
      oscillator.stop(ctx.currentTime + 0.03)
    } catch (e) {
      // Silently fail
    }
  }, [enabled, initAudio])

  return { 
    playKeypress, 
    playEnter, 
    playError, 
    playSuccess,
    playBoot,
    playTabComplete
  }
}

export default useTerminalSounds
