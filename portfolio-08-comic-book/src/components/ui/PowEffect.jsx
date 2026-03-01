/**
 * PowEffect Component
 * ===================
 * Comic-style POW/BAM/KAPOW explosion effect.
 */

import { motion } from 'framer-motion'
import { powEffect, powPulse, easings } from '../../utils/motion'

const PowEffect = ({
  children,
  className = '',
  animate = true,
  pulse = true,
  delay = 0,
  ...props
}) => {
  return (
    <motion.div
      className={`pow-effect inline-block ${className}`}
      initial={animate ? { scale: 0, rotate: -30 } : false}
      animate={animate ? { 
        scale: 1, 
        rotate: 0,
        ...(pulse && {
          scale: [1, 1.05, 1],
        }),
      } : (pulse ? { scale: [1, 1.05, 1] } : {})}
      transition={{
        delay,
        type: 'spring',
        stiffness: 500,
        damping: 15,
        ...(pulse && {
          scale: {
            repeat: Infinity,
            duration: 2,
          },
        }),
      }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default PowEffect
