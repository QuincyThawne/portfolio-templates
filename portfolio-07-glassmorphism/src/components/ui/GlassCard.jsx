import { motion } from 'framer-motion'
import { useMagnetic } from '../hooks'

/**
 * GLASS CARD COMPONENT
 * Reusable glassmorphism card with hover effects.
 */
const GlassCard = ({ 
  children, 
  variant = 'default', // 'default' | 'strong' | 'pink' | 'purple' | 'blue' | 'cyan'
  className = '',
  hoverable = true,
  glowOnHover = false,
  ...props 
}) => {
  const glassClasses = {
    default: 'glass',
    strong: 'glass-strong',
    pink: 'glass-pink',
    purple: 'glass-purple',
    blue: 'glass-blue',
    cyan: 'glass',
  }

  const glowColors = {
    pink: 'rgba(255, 107, 157, 0.4)',
    purple: 'rgba(196, 76, 255, 0.4)',
    blue: 'rgba(76, 201, 255, 0.4)',
    cyan: 'rgba(0, 212, 170, 0.4)',
    default: 'rgba(196, 76, 255, 0.3)',
    strong: 'rgba(196, 76, 255, 0.3)',
  }

  return (
    <motion.div
      className={`${glassClasses[variant]} rounded-3xl ${className}`}
      whileHover={hoverable ? { 
        y: -8, 
        scale: 1.02,
        boxShadow: glowOnHover ? `0 20px 40px ${glowColors[variant]}` : undefined,
      } : {}}
      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default GlassCard
