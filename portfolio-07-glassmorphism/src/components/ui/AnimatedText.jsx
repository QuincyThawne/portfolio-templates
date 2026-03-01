import { motion } from 'framer-motion'

/**
 * GRADIENT TEXT COMPONENT
 * Text with animated aurora gradient.
 */
export const GradientText = ({ 
  children, 
  className = '',
  animate = true,
}) => {
  return (
    <motion.span
      className={`bg-gradient-to-r from-aurora-pink via-aurora-purple to-aurora-blue 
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

/**
 * ANIMATED TEXT REVEAL
 * Word-by-word reveal animation.
 */
export const AnimatedText = ({ 
  text, 
  className = '',
  isInView = true,
  delay = 0,
}) => {
  const words = text.split(' ')

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: delay,
      },
    },
  }

  const wordVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      filter: 'blur(10px)',
    },
    visible: { 
      opacity: 1, 
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.5,
        ease: [0.23, 1, 0.32, 1],
      },
    },
  }

  return (
    <motion.span
      className={`inline-block ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block"
          variants={wordVariants}
        >
          {word}&nbsp;
        </motion.span>
      ))}
    </motion.span>
  )
}

export default { GradientText, AnimatedText }
