import { motion } from 'framer-motion'
import { personalInfo, availability } from '../../data/portfolio'

const HeroCard = () => {
  return (
    <div className="bento-card h-full p-8 flex flex-col justify-between relative overflow-hidden group">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-blue opacity-10 group-hover:opacity-20 transition-opacity duration-500" />
      
      {/* Animated floating shapes */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 10, 0],
          y: [0, -10, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-10 right-10 w-32 h-32 rounded-full bg-bento-accent/10 blur-3xl" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, -15, 0],
          y: [0, 15, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-10 left-10 w-24 h-24 rounded-full bg-bento-purple/10 blur-2xl" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.4, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-1/2 right-1/4 w-16 h-16 rounded-full bg-bento-pink/10 blur-xl" 
      />
      
      {/* Content */}
      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-4"
        >
          {availability.status === 'available' && (
            <motion.span 
              animate={{ boxShadow: ['0 0 0 0 rgba(34, 197, 94, 0.4)', '0 0 0 8px rgba(34, 197, 94, 0)', '0 0 0 0 rgba(34, 197, 94, 0)'] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-500 inline-flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Available for {availability.type}
            </motion.span>
          )}
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight"
        >
          Hi, I'm
          <br />
          <motion.span 
            className="bg-gradient-to-r from-bento-accent via-bento-purple to-bento-pink bg-clip-text text-transparent inline-block"
            animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            style={{ backgroundSize: '200% auto' }}
          >
            {personalInfo.name}
          </motion.span>
        </motion.h1>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="relative z-10"
      >
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-md">
          {personalInfo.bio.short}
        </p>
        
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px -10px rgba(0,0,0,0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium text-sm transition-all magnetic-btn"
          >
            View Work
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px -10px rgba(0,0,0,0.2)' }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-medium text-sm transition-all magnetic-btn"
          >
            Contact Me
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}

export default HeroCard
