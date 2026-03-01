import { motion } from 'framer-motion'
import { personalInfo } from '../../data/portfolio'

const AboutCard = () => {
  return (
    <div className="bento-card h-full p-6 flex flex-col justify-center relative overflow-hidden group">
      {/* Subtle background effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <motion.h3 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2 relative z-10"
      >
        About
      </motion.h3>
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-gray-700 dark:text-gray-300 leading-relaxed relative z-10"
      >
        {personalInfo.bio.short}
      </motion.p>
      
      {/* Interest tags */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex flex-wrap gap-2 mt-4 relative z-10"
      >
        {personalInfo.bio.interests.slice(0, 3).map((interest, index) => (
          <motion.span
            key={interest}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            whileHover={{ scale: 1.05, y: -2 }}
            className="px-2 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 cursor-default"
          >
            {interest}
          </motion.span>
        ))}
      </motion.div>
    </div>
  )
}

export default AboutCard
