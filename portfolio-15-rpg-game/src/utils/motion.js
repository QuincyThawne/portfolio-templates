/**
 * Motion Utilities - RPG Game Theme
 * ===================================
 * Framer Motion animation variants and utilities.
 * Designed for game UI feel with satisfying feedback.
 */

// ============================================
// TIMING & EASING
// ============================================
export const easings = {
  // RPG-style snappy entrance
  gameEnter: [0.25, 0.46, 0.45, 0.94],
  // Smooth fade for menus
  menuEase: [0.4, 0, 0.2, 1],
  // Bouncy for achievements
  bounce: [0.68, -0.55, 0.265, 1.55],
  // Epic reveal
  epicReveal: [0.16, 1, 0.3, 1],
}

export const durations = {
  instant: 0.1,
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
  epic: 0.8,
}

// ============================================
// PANEL ANIMATIONS
// ============================================
export const panelReveal = {
  hidden: { 
    opacity: 0, 
    y: 20,
    scale: 0.95,
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: durations.normal,
      ease: easings.gameEnter,
    },
  },
}

export const panelRevealLeft = {
  hidden: { 
    opacity: 0, 
    x: -30,
  },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: durations.normal,
      ease: easings.gameEnter,
    },
  },
}

export const panelRevealRight = {
  hidden: { 
    opacity: 0, 
    x: 30,
  },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: durations.normal,
      ease: easings.gameEnter,
    },
  },
}

// ============================================
// QUEST & LIST ITEM ANIMATIONS
// ============================================
export const questItemReveal = {
  hidden: { 
    opacity: 0, 
    x: -20,
  },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.1,
      duration: durations.normal,
      ease: easings.gameEnter,
    },
  }),
}

export const listItemStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

// ============================================
// SKILL ANIMATIONS
// ============================================
export const skillCardReveal = {
  hidden: { 
    opacity: 0, 
    scale: 0.8,
  },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: durations.normal,
      ease: easings.gameEnter,
    },
  }),
}

export const skillBarFill = {
  hidden: { width: 0 },
  visible: (level) => ({
    width: `${level}%`,
    transition: {
      delay: 0.3,
      duration: durations.slow,
      ease: easings.epicReveal,
    },
  }),
}

export const skillBarFillDelayed = (i, level) => ({
  initial: { width: 0 },
  animate: { width: `${level}%` },
  transition: {
    delay: i * 0.1 + 0.3,
    duration: durations.slow,
    ease: easings.epicReveal,
  },
})

// ============================================
// INVENTORY ANIMATIONS
// ============================================
export const inventorySlotReveal = {
  hidden: { scale: 0 },
  visible: (i) => ({
    scale: 1,
    transition: {
      delay: i * 0.05,
      duration: durations.fast,
      ease: easings.bounce,
    },
  }),
}

export const inventorySlotHover = {
  scale: 1.1,
  transition: { duration: durations.fast },
}

export const itemDetailsReveal = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: {
      duration: durations.fast,
    },
  },
}

// ============================================
// STAT BAR ANIMATIONS
// ============================================
export const statBarFill = {
  hidden: { width: 0 },
  visible: (percentage) => ({
    width: `${percentage}%`,
    transition: {
      duration: durations.slow,
      ease: easings.epicReveal,
    },
  }),
}

export const statBarReveal = {
  hidden: { opacity: 0, scaleX: 0 },
  visible: { 
    opacity: 1, 
    scaleX: 1,
    transition: {
      duration: durations.normal,
      ease: easings.gameEnter,
    },
  },
}

// ============================================
// ACHIEVEMENT POPUP
// ============================================
export const achievementPopup = {
  hidden: { 
    y: -100, 
    opacity: 0,
    scale: 0.8,
  },
  visible: { 
    y: 0, 
    opacity: 1,
    scale: 1,
    transition: {
      duration: durations.normal,
      ease: easings.bounce,
    },
  },
  exit: { 
    y: -100, 
    opacity: 0,
    scale: 0.8,
    transition: {
      duration: durations.fast,
    },
  },
}

// ============================================
// TAB NAVIGATION
// ============================================
export const tabIndicator = {
  layoutId: 'activeTab',
  transition: {
    type: 'spring',
    stiffness: 500,
    damping: 30,
  },
}

export const tabHover = {
  scale: 1.05,
  transition: { duration: durations.fast },
}

export const tabTap = {
  scale: 0.95,
}

// ============================================
// CHARACTER PANEL
// ============================================
export const avatarReveal = {
  hidden: { 
    opacity: 0, 
    scale: 0,
    rotate: -180,
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    rotate: 0,
    transition: {
      duration: durations.slow,
      ease: easings.bounce,
    },
  },
}

export const characterInfoReveal = {
  hidden: { opacity: 0, y: 10 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: durations.normal,
      ease: easings.gameEnter,
    },
  },
}

export const statsContainerReveal = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
}

export const statItemReveal = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: durations.normal,
      ease: easings.gameEnter,
    },
  },
}

// ============================================
// XP BAR
// ============================================
export const xpBarFill = {
  hidden: { width: 0 },
  visible: (xpPercentage) => ({
    width: `${xpPercentage}%`,
    transition: {
      delay: 0.5,
      duration: durations.epic,
      ease: easings.epicReveal,
    },
  }),
}

// ============================================
// HOVER EFFECTS
// ============================================
export const cardHover = {
  scale: 1.02,
  transition: { duration: durations.fast },
}

export const buttonHover = {
  scale: 1.05,
  transition: { duration: durations.fast },
}

export const buttonTap = {
  scale: 0.95,
}

// ============================================
// PROGRESS ANIMATIONS
// ============================================
export const progressFill = {
  initial: { width: 0 },
  animate: (progress) => ({
    width: `${progress}%`,
    transition: {
      duration: durations.slow,
      ease: easings.epicReveal,
    },
  }),
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Create staggered reveal for list items
 */
export const createStaggeredReveal = (baseDelay = 0, staggerAmount = 0.1) => ({
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: baseDelay,
        staggerChildren: staggerAmount,
      },
    },
  },
  item: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: durations.normal,
        ease: easings.gameEnter,
      },
    },
  },
})

/**
 * Create delayed reveal based on index
 */
export const createIndexedReveal = (index, baseDelay = 0.1) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: {
    delay: index * baseDelay,
    duration: durations.normal,
    ease: easings.gameEnter,
  },
})

/**
 * Create scale reveal for grid items
 */
export const createScaleReveal = (index, baseDelay = 0.05) => ({
  initial: { scale: 0 },
  animate: { scale: 1 },
  transition: {
    delay: index * baseDelay,
    duration: durations.fast,
    ease: easings.bounce,
  },
})

export default {
  easings,
  durations,
  panelReveal,
  panelRevealLeft,
  panelRevealRight,
  questItemReveal,
  listItemStagger,
  skillCardReveal,
  skillBarFill,
  skillBarFillDelayed,
  inventorySlotReveal,
  inventorySlotHover,
  itemDetailsReveal,
  statBarFill,
  statBarReveal,
  achievementPopup,
  tabIndicator,
  tabHover,
  tabTap,
  avatarReveal,
  characterInfoReveal,
  statsContainerReveal,
  statItemReveal,
  xpBarFill,
  cardHover,
  buttonHover,
  buttonTap,
  progressFill,
  createStaggeredReveal,
  createIndexedReveal,
  createScaleReveal,
}
