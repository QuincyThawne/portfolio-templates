import { motion } from 'framer-motion'
import { magnifyHover } from '../utils/motion'

const StickyNote = ({ children, rotation = 0, pinColor = 'red', color = 'yellow' }) => {
  const bgColor = color === 'pink' ? 'bg-pink-200' : 'bg-board-paperYellow'

  return (
    <motion.div 
      className={`sticky-note ${bgColor} p-4 w-52 relative cursor-pointer magnify-on-hover`}
      style={{ transform: `rotate(${rotation}deg)` }}
      {...magnifyHover}
    >
      {/* Push pin */}
      <div className={`push-pin push-pin-${pinColor} -top-2 left-1/2 -translate-x-1/2`} />

      {/* Content */}
      <div className="text-board-ink">
        {children}
      </div>

      {/* Corner fold */}
      <div 
        className="absolute bottom-0 right-0 w-8 h-8"
        style={{
          background: 'linear-gradient(135deg, transparent 50%, rgba(0,0,0,0.1) 50%)',
        }}
      />
    </motion.div>
  )
}

export default StickyNote
