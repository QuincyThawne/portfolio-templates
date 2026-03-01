/**
 * MOTION UTILITIES - MUSIC PLAYER THEME
 * ======================================
 * Spotify-inspired animation presets and utilities.
 */

// ============================================
// EASING CURVES
// ============================================
export const easings = {
  // Smooth player easing
  smooth: [0.4, 0, 0.2, 1],
  // Snappy interaction
  snap: [0.34, 1.56, 0.64, 1],
  // Gentle bounce
  bounce: [0.68, -0.55, 0.27, 1.55],
  // Linear for progress
  linear: [0, 0, 1, 1],
}

// ============================================
// DURATION TOKENS
// ============================================
export const durations = {
  instant: 0.1,
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
  smooth: 0.6,
}

// ============================================
// VIEW TRANSITIONS
// ============================================
export const viewTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: durations.normal, ease: easings.smooth },
}

// ============================================
// CARD ANIMATIONS
// ============================================
export const cardHover = {
  whileHover: {
    y: -5,
    transition: { duration: durations.fast },
  },
}

export const cardReveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      delay,
      duration: durations.normal,
      ease: easings.smooth,
    },
  },
})

// ============================================
// ALBUM ART ANIMATIONS
// ============================================
export const albumSpin = (isPlaying) => ({
  animate: {
    rotate: isPlaying ? 360 : 0,
  },
  transition: {
    repeat: Infinity,
    duration: 3,
    ease: 'linear',
  },
})

export const albumPulse = {
  whileHover: {
    scale: 1.02,
    transition: { duration: durations.fast },
  },
  whileTap: {
    scale: 0.98,
  },
}

// ============================================
// PLAY BUTTON ANIMATIONS
// ============================================
export const playButtonReveal = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 8 },
  transition: { duration: durations.fast },
}

export const playButtonHover = {
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.95 },
}

// ============================================
// SIDEBAR ANIMATIONS
// ============================================
export const sidebarItemReveal = (delay = 0) => ({
  initial: { opacity: 0, x: -20 },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      delay,
      duration: durations.normal,
      ease: easings.smooth,
    },
  },
})

// ============================================
// TRACK LIST ANIMATIONS
// ============================================
export const trackReveal = (index = 0) => ({
  initial: { opacity: 0, x: -20 },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.05 * index,
      duration: durations.normal,
      ease: easings.smooth,
    },
  },
})

// ============================================
// PROGRESS BAR ANIMATIONS
// ============================================
export const progressFill = (progress) => ({
  initial: { width: 0 },
  animate: {
    width: `${progress}%`,
    transition: {
      duration: durations.smooth,
      ease: easings.smooth,
    },
  },
})

// ============================================
// STAGGER PRESETS
// ============================================
export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
}

export const staggerChild = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.normal,
      ease: easings.smooth,
    },
  },
}

// ============================================
// VISUALIZER ANIMATION
// ============================================
export const visualizerBar = (delay = 0) => ({
  animate: {
    scaleY: [0.3, 1, 0.5, 0.8, 0.3],
    transition: {
      repeat: Infinity,
      duration: 0.8,
      delay,
      ease: 'easeInOut',
    },
  },
})

// ============================================
// HEADER SCALE (FOR ARTIST PAGES)
// ============================================
export const headerScale = {
  initial: { scale: 0.8, opacity: 0 },
  animate: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: durations.smooth,
      ease: easings.smooth,
    },
  },
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
export const createStaggerDelay = (index, baseDelay = 0, increment = 0.05) => 
  baseDelay + index * increment

export const formatDuration = (progress, totalDuration) => {
  const currentSeconds = Math.floor(progress * 0.037 * 100)
  const minutes = Math.floor(currentSeconds / 60)
  const seconds = currentSeconds % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}
