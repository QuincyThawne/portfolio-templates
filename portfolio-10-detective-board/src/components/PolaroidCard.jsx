import { motion } from 'framer-motion'
import { magnifyHover } from '../utils/motion'

const PolaroidCard = ({ emoji, caption, rotation = 0, pinColor = 'red' }) => {
  return (
    <motion.div 
      className="polaroid relative w-48 cursor-pointer magnify-on-hover"
      style={{ transform: `rotate(${rotation}deg)` }}
      {...magnifyHover}
    >
      {/* Push pin */}
      <div className={`push-pin push-pin-${pinColor} top-2 left-1/2 -translate-x-1/2`} />

      {/* Photo area */}
      <div className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-6xl">
        {emoji}
      </div>

      {/* Caption */}
      <div className="mt-2 text-center">
        <p className="handwritten text-lg text-board-ink">{caption}</p>
      </div>

      {/* Tape decoration */}
      <div 
        className="tape washi-tape washi-yellow absolute -top-3 left-4 w-16 transform -rotate-12"
      />
    </motion.div>
  )
}

export default PolaroidCard
