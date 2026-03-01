import { motion } from 'framer-motion'
import { magnifyHover, generateEvidenceId } from '../utils/motion'

const EvidenceCard = ({ title, children, rotation = 0, pinColor = 'red', wide = false }) => {
  return (
    <motion.div 
      className={`note-paper p-4 ${wide ? 'w-80' : 'w-56'} relative cursor-pointer magnify-on-hover`}
      style={{ transform: `rotate(${rotation}deg)` }}
      {...magnifyHover}
    >
      {/* Push pin */}
      <div className={`push-pin push-pin-${pinColor} -top-2 left-1/2 -translate-x-1/2`} />

      {/* Header with underline */}
      <div className="border-b-2 border-board-red pb-2 mb-3">
        <h3 className="font-bold text-board-ink text-sm uppercase tracking-wide">
          {title}
        </h3>
      </div>

      {/* Content */}
      <div className="text-board-ink">
        {children}
      </div>

      {/* Evidence number */}
      <div className="absolute bottom-2 right-2 text-xs text-board-pencil opacity-50">
        {generateEvidenceId()}
      </div>
    </motion.div>
  )
}

export default EvidenceCard
