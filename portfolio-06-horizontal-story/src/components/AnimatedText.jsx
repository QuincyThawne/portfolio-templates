import { motion } from 'framer-motion'
import { textReveal } from '../utils/motion'

/**
 * ANIMATED TEXT COMPONENT
 * Reveals text with a beautiful letter-by-letter animation.
 * Supports split-text effects for headlines.
 */
const AnimatedText = ({ 
  text, 
  className = '', 
  as: Component = 'span',
  isInView = true,
  delay = 0,
  type = 'words', // 'words' | 'letters' | 'lines'
}) => {
  const MotionComponent = motion[Component] || motion.span

  // Split text based on type
  const chunks = type === 'letters' 
    ? text.split('') 
    : type === 'lines'
      ? text.split('\n')
      : text.split(' ')

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: type === 'letters' ? 0.03 : 0.08,
        delayChildren: delay,
      },
    },
  }

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      rotateX: -80,
    },
    visible: { 
      opacity: 1, 
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.5,
        ease: [0.23, 1, 0.32, 1],
      },
    },
  }

  return (
    <MotionComponent
      className={`inline-block ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      style={{ perspective: 500 }}
    >
      {chunks.map((chunk, i) => (
        <motion.span
          key={i}
          className="inline-block"
          variants={itemVariants}
          style={{ transformOrigin: 'center bottom' }}
        >
          {chunk}
          {type !== 'letters' && type !== 'lines' && <span>&nbsp;</span>}
        </motion.span>
      ))}
    </MotionComponent>
  )
}

/**
 * GRADIENT TEXT COMPONENT
 * Text with animated gradient background.
 */
export const GradientText = ({ 
  children, 
  className = '',
  animate = true,
}) => {
  return (
    <motion.span
      className={`bg-gradient-to-r from-story-accent via-orange-400 to-story-accent 
                  bg-clip-text text-transparent bg-[length:200%_100%] ${className}`}
      animate={animate ? {
        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
      } : {}}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      {children}
    </motion.span>
  )
}

export default AnimatedText
