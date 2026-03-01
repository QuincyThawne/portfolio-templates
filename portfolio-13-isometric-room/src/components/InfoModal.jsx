import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { modalBackdrop, modalContent, buttonHover } from '../utils/motion'

const InfoModal = ({ item, onClose }) => {
  const { itemContent } = siteConfig
  const data = item ? itemContent[item] : null

  return (
    <AnimatePresence>
      {data && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            {...modalBackdrop}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
            {...modalContent}
          >
            <div className="info-card">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-room-accent to-room-highlight flex items-center justify-center text-2xl">
                    {data.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{data.title}</h3>
                    <p className="text-sm text-room-gray">{data.subtitle}</p>
                  </div>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Content */}
              <p className="text-room-gray mb-6 leading-relaxed">
                {data.content}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {data.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="px-3 py-1 rounded-full bg-room-accent/20 text-room-accent text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action */}
              <motion.button 
                onClick={onClose}
                className="w-full py-3 rounded-lg bg-room-accent text-white font-medium hover:opacity-90 transition-opacity"
                {...buttonHover}
              >
                {data.action.label}
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default InfoModal
