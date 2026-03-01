import { motion } from 'framer-motion'
import { availability } from '../../data/portfolio'

const statusConfig = {
  available: {
    gradient: 'gradient-green',
    label: 'Available',
    pulse: true,
  },
  busy: {
    gradient: 'gradient-orange',
    label: 'Busy',
    pulse: false,
  },
  unavailable: {
    gradient: 'gradient-dark',
    label: 'Unavailable',
    pulse: false,
  },
}

const AvailabilityCard = () => {
  const status = statusConfig[availability.status]
  
  return (
    <div className={`bento-card h-full p-6 flex flex-col justify-center items-center text-center ${status.gradient} text-white relative overflow-hidden group`}>
      {/* Animated background rings */}
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="w-20 h-20 rounded-full border border-white/20" />
      </motion.div>
      <motion.div
        animate={{ scale: [1.2, 1.8, 1.2], opacity: [0.05, 0.15, 0.05] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="w-28 h-28 rounded-full border border-white/10" />
      </motion.div>
      
      {/* Status indicator */}
      <motion.div
        animate={status.pulse ? { 
          scale: [1, 1.3, 1],
          boxShadow: ['0 0 0 0 rgba(255,255,255,0.4)', '0 0 0 10px rgba(255,255,255,0)', '0 0 0 0 rgba(255,255,255,0)']
        } : {}}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-4 h-4 rounded-full bg-white mb-3 relative z-10"
      />
      
      <motion.p 
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-medium text-sm relative z-10 text-white/90"
      >
        Open for
      </motion.p>
      <motion.p 
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="font-bold text-lg relative z-10"
      >
        {availability.type}
      </motion.p>
      
      {/* Response time */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-xs text-white/60 mt-2 relative z-10"
      >
        {availability.responseTime} response
      </motion.p>
    </div>
  )
}

export default AvailabilityCard
