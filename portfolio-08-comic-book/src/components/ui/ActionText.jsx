/**
 * ActionText Component
 * ====================
 * Comic-style action text with stroke effect and animations.
 */

import { motion } from 'framer-motion'
import { actionTextReveal, easings } from '../../utils/motion'
import { getColor } from '../../data/portfolio.config'

const ActionText = ({
  children,
  className = '',
  color = 'yellow',
  size = '5xl',
  animate = true,
  delay = 0,
  pulse = false,
  wiggle = false,
  ...props
}) => {
  const textColor = getColor(color)

  const getAnimation = () => {
    if (pulse) {
      return {
        scale: [1, 1.05, 1],
        transition: { repeat: Infinity, duration: 1.5 },
      }
    }
    if (wiggle) {
      return {
        rotate: [0, 5, -5, 0],
        transition: { repeat: Infinity, duration: 2 },
      }
    }
    return {}
  }

  return (
    <motion.span
      className={`font-comic action-text text-${size} ${className}`}
      style={{ color: textColor }}
      initial={animate ? { scale: 0.5, opacity: 0 } : false}
      animate={animate ? { scale: 1, opacity: 1, ...getAnimation() } : getAnimation()}
      transition={{
        delay,
        type: 'spring',
        stiffness: 300,
        damping: 15,
      }}
      {...props}
    >
      {children}
    </motion.span>
  )
}

export default ActionText
