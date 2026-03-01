/**
 * ComicButton Component
 * =====================
 * Animated comic-style button with various color options.
 */

import { motion } from 'framer-motion'
import { useMagnetic } from '../../hooks'
import { getColor } from '../../data/portfolio.config'
import { comicButtonHover, easings } from '../../utils/motion'

const ComicButton = ({
  children,
  href,
  onClick,
  className = '',
  color = 'yellow',
  size = 'md',
  magnetic = true,
  ...props
}) => {
  const { ref, style, handlers } = useMagnetic(0.2)
  const bgColor = getColor(color)

  const sizes = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-6 py-2 text-xl',
    lg: 'px-8 py-3 text-xl',
  }

  const buttonClasses = `
    comic-button
    ${sizes[size]}
    font-comic
    inline-block
    cursor-pointer
    ${className}
  `

  const ButtonWrapper = magnetic ? motion.span : 'span'
  const wrapperProps = magnetic ? { ref, style, ...handlers } : {}

  const MotionComponent = href ? motion.a : motion.button

  return (
    <ButtonWrapper {...wrapperProps} className="inline-block">
      <MotionComponent
        href={href}
        onClick={onClick}
        className={buttonClasses}
        style={{ backgroundColor: bgColor }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{ ease: easings.snap }}
        {...props}
      >
        {children}
      </MotionComponent>
    </ButtonWrapper>
  )
}

export default ComicButton
