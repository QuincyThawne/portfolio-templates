import { motion } from 'framer-motion'
import { useCursor } from '../hooks'
import { cursorVariants } from '../utils/motion'

/**
 * CUSTOM CURSOR COMPONENT
 * A smooth, GPU-accelerated custom cursor with multiple states.
 */
const CustomCursor = () => {
  const { cursorPosition, cursorVariant, isVisible } = useCursor()

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorPosition.x - 8,
          y: cursorPosition.y - 8,
        }}
        variants={cursorVariants}
        animate={cursorVariant}
        initial="default"
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
        }}
      />
      
      {/* Trailing cursor ring */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-story-accent/50 pointer-events-none z-[9998]"
        style={{
          x: cursorPosition.x - 20,
          y: cursorPosition.y - 20,
        }}
        animate={{
          scale: cursorVariant === 'hover' ? 1.5 : 1,
          opacity: isVisible ? (cursorVariant === 'hover' ? 0.8 : 0.4) : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 20,
        }}
      />
    </>
  )
}

export default CustomCursor
