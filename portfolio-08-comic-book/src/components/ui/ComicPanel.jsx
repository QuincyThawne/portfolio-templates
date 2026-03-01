/**
 * ComicPanel Component
 * ====================
 * Reusable comic-style panel with various effects.
 */

import { motion } from 'framer-motion'
import { forwardRef } from 'react'
import { panelReveal, easings } from '../../utils/motion'
import { getColor } from '../../data/portfolio.config'

const ComicPanel = forwardRef(({
  children,
  className = '',
  color = 'white',
  effect = null, // 'halftone', 'starburst', 'speedLines'
  panelNumber = null,
  animate = true,
  delay = 0,
  hover = true,
  ...props
}, ref) => {
  const bgColor = getColor(color)
  
  const effectClasses = {
    halftone: 'halftone',
    starburst: 'starburst',
    speedLines: 'relative',
  }

  return (
    <motion.div
      ref={ref}
      className={`
        comic-panel 
        ${effectClasses[effect] || ''} 
        ${className}
      `}
      style={{ backgroundColor: bgColor }}
      initial={animate ? { opacity: 0, y: 30 } : false}
      animate={animate ? { opacity: 1, y: 0 } : false}
      transition={{ delay, duration: 0.5, ease: easings.smooth }}
      whileHover={hover ? { scale: 1.01 } : undefined}
      {...props}
    >
      {/* Speed lines overlay */}
      {effect === 'speedLines' && <div className="speed-lines" />}
      
      {/* Panel number badge */}
      {panelNumber && (
        <div className="absolute -top-2 -left-2 bg-comic-black text-white font-comic px-2 py-1 text-sm z-20">
          {panelNumber}
        </div>
      )}
      
      {/* Content wrapper */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  )
})

ComicPanel.displayName = 'ComicPanel'

export default ComicPanel
