/**
 * MOTION UTILITIES - GLASSMORPHISM
 * ==================================
 * Reusable animation presets for the aurora/glassmorphism design.
 */

// ============================================
// EASING CURVES
// ============================================
export const easings = {
  smooth: [0.25, 0.1, 0.25, 1],
  snap: [0.68, -0.55, 0.265, 1.55],
  elegant: [0.23, 1, 0.32, 1],
  bounce: [0.68, -0.6, 0.32, 1.6],
  spring: { type: 'spring', stiffness: 300, damping: 20 },
}

// ============================================
// DURATION TOKENS
// ============================================
export const durations = {
  instant: 0.1,
  fast: 0.2,
  normal: 0.4,
  slow: 0.6,
  dramatic: 1,
}

// ============================================
// FRAMER MOTION VARIANTS
// ============================================

// Fade + slide animations
export const fadeSlide = {
  up: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },
  down: {
    initial: { opacity: 0, y: -40 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
  },
  left: {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  },
  right: {
    initial: { opacity: 0, x: -40 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
  },
}

// Scale reveal with glow
export const glassReveal = {
  initial: { 
    opacity: 0, 
    scale: 0.9,
    filter: 'blur(10px)',
  },
  animate: { 
    opacity: 1, 
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.6,
      ease: easings.elegant,
    },
  },
}

// Stagger container
export const staggerContainer = (staggerDelay = 0.1) => ({
  initial: {},
  animate: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.1,
    },
  },
})

// Card hover with glow effect
export const glassCardHover = {
  rest: {
    scale: 1,
    y: 0,
  },
  hover: {
    scale: 1.02,
    y: -8,
    transition: { 
      duration: 0.3, 
      ease: easings.smooth,
    },
  },
}

// Floating animation
export const floatingAnimation = (amplitude = 20, duration = 6) => ({
  y: [0, -amplitude, 0],
  transition: {
    duration,
    repeat: Infinity,
    ease: 'easeInOut',
  },
})

// Orbit rotation
export const orbitAnimation = (radius = 100, duration = 20) => ({
  x: [0, radius, 0, -radius, 0],
  y: [-radius / 2, 0, radius / 2, 0, -radius / 2],
  transition: {
    duration,
    repeat: Infinity,
    ease: 'linear',
  },
})

// Pulse glow
export const pulseGlow = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(196, 76, 255, 0.3)',
      '0 0 40px rgba(196, 76, 255, 0.6)',
      '0 0 20px rgba(196, 76, 255, 0.3)',
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// Gradient shift animation
export const gradientShift = {
  animate: {
    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: 'linear',
    },
  },
}

// Progress bar fill
export const progressFill = (percentage, delay = 0) => ({
  initial: { width: 0 },
  animate: { 
    width: `${percentage}%`,
    transition: {
      duration: 1,
      delay,
      ease: easings.elegant,
    },
  },
})

// ============================================
// MAGNETIC BUTTON EFFECT
// ============================================
export const magneticConfig = {
  strength: 0.3,
  damping: 20,
  stiffness: 150,
}

// ============================================
// SCROLL TRIGGER ANIMATIONS
// ============================================
export const scrollReveal = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, ease: easings.elegant },
}

// ============================================
// HELPER FUNCTIONS
// ============================================

// Get color-specific glow
export const getGlowColor = (color) => {
  const colors = {
    pink: 'rgba(255, 107, 157, 0.4)',
    purple: 'rgba(196, 76, 255, 0.4)',
    blue: 'rgba(76, 201, 255, 0.4)',
    cyan: 'rgba(0, 212, 170, 0.4)',
  }
  return colors[color] || colors.purple
}

// Get gradient by color name
export const getGradient = (color) => {
  const gradients = {
    pink: 'linear-gradient(90deg, #ff6b9d, #c44cff)',
    purple: 'linear-gradient(90deg, #c44cff, #ff6b9d)',
    blue: 'linear-gradient(90deg, #4cc9ff, #c44cff)',
    cyan: 'linear-gradient(90deg, #00d4aa, #4cc9ff)',
  }
  return gradients[color] || gradients.purple
}

export default {
  easings,
  durations,
  fadeSlide,
  glassReveal,
  staggerContainer,
  glassCardHover,
  floatingAnimation,
  pulseGlow,
  gradientShift,
  scrollReveal,
  getGlowColor,
  getGradient,
}
