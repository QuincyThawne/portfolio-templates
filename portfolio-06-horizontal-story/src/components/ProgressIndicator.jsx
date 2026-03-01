import { motion } from 'framer-motion'

const ProgressIndicator = ({ progress, panelCount = 6 }) => {
  return (
    <>
      {/* Top progress bar with gradient */}
      <div className="fixed top-0 left-0 w-full h-1 bg-story-dark/50 z-[60]">
        <motion.div 
          className="h-full bg-gradient-to-r from-story-accent via-orange-400 to-story-accent"
          style={{ 
            width: `${progress * 100}%`,
            backgroundSize: '200% 100%',
          }}
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      {/* Side progress dots */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        {[...Array(panelCount)].map((_, i) => {
          const isActive = progress >= i / panelCount && progress < (i + 1) / panelCount
          const isPast = progress >= (i + 1) / panelCount
          
          return (
            <motion.div
              key={i}
              className="relative"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
            >
              <motion.div
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  isActive 
                    ? 'bg-story-accent' 
                    : isPast 
                      ? 'bg-story-accent/50' 
                      : 'bg-story-muted/30'
                }`}
                animate={{
                  scale: isActive ? 1.5 : 1,
                }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
              
              {/* Active ring pulse */}
              {isActive && (
                <motion.div
                  className="absolute inset-0 w-2 h-2 rounded-full bg-story-accent"
                  animate={{
                    scale: [1, 2.5, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Bottom scroll indicator line */}
      <div className="fixed bottom-16 left-0 w-full h-px bg-story-muted/20 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-story-accent to-orange-400"
          style={{ width: `${progress * 100}%` }}
        />
        
        {/* Progress marker */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-story-accent rounded-full shadow-lg shadow-story-accent/50"
          style={{ left: `${progress * 100}%` }}
          animate={{
            boxShadow: [
              '0 0 10px rgba(255, 107, 53, 0.5)',
              '0 0 20px rgba(255, 107, 53, 0.8)',
              '0 0 10px rgba(255, 107, 53, 0.5)',
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
    </>
  )
}

export default ProgressIndicator
