/**
 * SpeechBubble Component
 * ======================
 * Comic-style speech and thought bubbles.
 */

import { motion } from 'framer-motion'
import { speechBubbleReveal, thoughtReveal, easings } from '../../utils/motion'

const SpeechBubble = ({
  children,
  className = '',
  variant = 'speech', // 'speech', 'thought'
  animate = true,
  delay = 0,
  ...props
}) => {
  const variants = {
    speech: 'speech-bubble',
    thought: 'thought-bubble',
  }

  const animations = {
    speech: speechBubbleReveal,
    thought: thoughtReveal,
  }

  return (
    <motion.div
      className={`${variants[variant]} ${className}`}
      initial={animate ? { scale: 0, opacity: 0 } : false}
      animate={animate ? { scale: 1, opacity: 1 } : false}
      transition={{
        delay,
        type: 'spring',
        stiffness: 400,
        damping: 20,
      }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default SpeechBubble
