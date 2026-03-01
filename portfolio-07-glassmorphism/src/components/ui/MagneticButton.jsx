import { motion } from 'framer-motion'
import { useMagnetic } from '../hooks'

/**
 * MAGNETIC BUTTON COMPONENT
 * A button with magnetic attraction and glow effects.
 */
const MagneticButton = ({ 
  children, 
  href, 
  onClick, 
  variant = 'primary', // 'primary' | 'secondary' | 'glass'
  className = '',
  strength = 0.3,
  ...props 
}) => {
  const { ref, style, handlers } = useMagnetic(strength)
  const isLink = !!href

  const variants = {
    primary: `px-8 py-4 rounded-full font-semibold 
              bg-gradient-to-r from-aurora-pink to-aurora-purple
              hover:shadow-[0_0_40px_rgba(196,76,255,0.5)]
              transition-all duration-300`,
    secondary: `px-8 py-4 glass rounded-full font-semibold 
                hover:bg-white/10 transition-all duration-300`,
    glass: `px-6 py-2 glass-pink rounded-full text-white font-medium 
            hover:glow-pink transition-all duration-300`,
  }

  const Component = isLink ? motion.a : motion.button

  return (
    <Component
      ref={ref}
      href={href}
      onClick={onClick}
      className={`${variants[variant]} ${className}`}
      style={style}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...handlers}
      {...props}
    >
      {children}
    </Component>
  )
}

export default MagneticButton
