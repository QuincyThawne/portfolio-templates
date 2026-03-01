import { motion } from 'framer-motion'
import { useMagnetic } from '../hooks'

/**
 * MAGNETIC BUTTON COMPONENT
 * A button with magnetic attraction on hover.
 * Creates a premium, interactive feel.
 */
const MagneticButton = ({ 
  children, 
  href, 
  onClick, 
  className = '',
  strength = 0.4,
  as: Component = 'button',
  ...props 
}) => {
  const { ref, style, handlers } = useMagnetic(strength)

  const MotionComponent = motion[Component] || motion.button
  const isLink = Component === 'a' || href

  return (
    <MotionComponent
      ref={ref}
      href={href}
      onClick={onClick}
      className={`relative inline-block ${className}`}
      style={style}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      {...handlers}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      
      {/* Glow effect on hover */}
      <motion.span
        className="absolute inset-0 rounded-full bg-story-accent opacity-0"
        whileHover={{ opacity: 0.2 }}
        transition={{ duration: 0.3 }}
      />
    </MotionComponent>
  )
}

export default MagneticButton
