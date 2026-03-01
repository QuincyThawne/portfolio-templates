/**
 * MOTION UTILITIES - COMIC BOOK THEME
 * ====================================
 * Comic-inspired animation presets and utilities.
 */

// ============================================
// EASING CURVES
// ============================================
export const easings = {
  // Comic-style snap
  snap: [0.68, -0.55, 0.27, 1.55],
  // Bouncy entrance
  bounce: [0.68, -0.6, 0.32, 1.6],
  // Smooth ease
  smooth: [0.4, 0, 0.2, 1],
  // Quick pop
  pop: [0.34, 1.56, 0.64, 1],
  // Impact
  impact: [0.16, 1, 0.3, 1],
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
// COMIC PANEL ANIMATIONS
// ============================================
export const panelReveal = {
  initial: {
    opacity: 0,
    scale: 0.9,
    y: 30,
  },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: durations.normal,
      ease: easings.bounce,
    },
  },
}

export const panelSlideLeft = {
  initial: { opacity: 0, x: -50 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: { duration: durations.normal, ease: easings.smooth },
  },
}

export const panelSlideRight = {
  initial: { opacity: 0, x: 50 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: { duration: durations.normal, ease: easings.smooth },
  },
}

// ============================================
// ACTION TEXT ANIMATIONS
// ============================================
export const actionTextReveal = {
  initial: {
    scale: 0.5,
    opacity: 0,
    rotate: -10,
  },
  animate: {
    scale: 1,
    opacity: 1,
    rotate: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 15,
    },
  },
}

export const actionWordPulse = {
  animate: {
    scale: [1, 1.1, 1],
    transition: {
      repeat: Infinity,
      duration: 1.5,
    },
  },
}

export const actionWordWiggle = {
  animate: {
    rotate: [0, 10, -10, 0],
    transition: {
      repeat: Infinity,
      duration: 2,
    },
  },
}

// ============================================
// SPEECH BUBBLE ANIMATIONS
// ============================================
export const speechBubbleReveal = {
  initial: { scale: 0, opacity: 0 },
  animate: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 20,
    },
  },
}

export const thoughtReveal = {
  initial: { scale: 0, opacity: 0, y: 20 },
  animate: {
    scale: 1,
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.2,
      type: 'spring',
      stiffness: 300,
    },
  },
}

// ============================================
// COMIC BUTTON ANIMATIONS
// ============================================
export const comicButtonHover = {
  whileHover: {
    scale: 1.05,
    y: -2,
    transition: { duration: durations.fast },
  },
  whileTap: {
    scale: 0.98,
    y: 0,
  },
}

export const comicButtonPress = {
  whileTap: {
    scale: 0.95,
    boxShadow: '2px 2px 0 #1a1a1a',
  },
}

// ============================================
// STAGGER PRESETS
// ============================================
export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

export const staggerFast = {
  transition: {
    staggerChildren: 0.05,
    delayChildren: 0.1,
  },
}

export const staggerSlow = {
  transition: {
    staggerChildren: 0.15,
    delayChildren: 0.3,
  },
}

// ============================================
// SKILL BAR ANIMATION
// ============================================
export const skillBarFill = (level, delay = 0) => ({
  initial: { width: 0 },
  animate: {
    width: `${level}%`,
    transition: {
      delay,
      duration: 0.8,
      ease: easings.smooth,
    },
  },
})

// ============================================
// PROJECT CARD ANIMATIONS
// ============================================
export const projectCardHover = {
  whileHover: {
    scale: 1.02,
    y: -5,
    transition: { duration: durations.fast },
  },
}

export const projectEmojiWiggle = (delay = 0) => ({
  animate: {
    rotate: [0, 10, -10, 0],
    transition: {
      repeat: Infinity,
      duration: 2,
      delay,
    },
  },
})

// ============================================
// POW/BAM EFFECTS
// ============================================
export const powEffect = {
  initial: { scale: 0, rotate: -30 },
  animate: {
    scale: 1,
    rotate: 0,
    transition: {
      type: 'spring',
      stiffness: 500,
      damping: 15,
    },
  },
}

export const powPulse = {
  animate: {
    scale: [1, 1.05, 1],
    transition: {
      repeat: Infinity,
      duration: 2,
    },
  },
}

// ============================================
// CONTACT ANIMATIONS
// ============================================
export const contactSlide = {
  whileHover: {
    x: 10,
    transition: { duration: durations.fast },
  },
}

// ============================================
// SCROLL REVEAL
// ============================================
export const scrollReveal = (direction = 'up', delay = 0) => {
  const directions = {
    up: { y: 50 },
    down: { y: -50 },
    left: { x: -50 },
    right: { x: 50 },
  }
  
  return {
    initial: {
      opacity: 0,
      ...directions[direction],
    },
    animate: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        delay,
        duration: durations.normal,
        ease: easings.smooth,
      },
    },
  }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
export const createStaggerDelay = (index, baseDelay = 0.1) => ({
  transition: { delay: baseDelay + index * 0.1 },
})

export const getColorValue = (colorName) => {
  const colors = {
    red: '#ff3b3f',
    blue: '#2196f3',
    cyan: '#00bcd4',
    pink: '#e91e63',
    yellow: '#ffeb3b',
    cream: '#fff9c4',
    black: '#1a1a1a',
  }
  return colors[colorName] || colorName
}
