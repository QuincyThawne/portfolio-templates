import { motion } from 'framer-motion'
import { techStack } from '../../data/portfolio'

const TechStackCard = () => {
  // Flatten techStack object into a single array
  const allTech = [...(techStack.primary || []), ...(techStack.secondary || []), ...(techStack.tools || [])]

  return (
    <div className="bento-card h-full p-6 flex flex-col justify-center relative overflow-hidden group">
      {/* Background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <h3 className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3 relative z-10">
        Tech Stack
      </h3>
      <div className="flex flex-wrap gap-2 relative z-10">
        {allTech.map((tech, index) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ 
              delay: 0.6 + index * 0.06,
              type: 'spring',
              stiffness: 200
            }}
            whileHover={{ 
              scale: 1.1, 
              y: -4,
              boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
            }}
            className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center gap-2 cursor-default transition-shadow duration-200"
            style={{ 
              borderLeft: `3px solid ${tech.color}` 
            }}
          >
            <span className="text-lg">{tech.icon}</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {tech.name}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default TechStackCard
