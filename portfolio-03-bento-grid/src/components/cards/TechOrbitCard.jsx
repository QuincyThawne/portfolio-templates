import { motion } from 'framer-motion'
import { useState } from 'react'
import { techStack } from '../../data/portfolio'

const TechOrbitCard = () => {
  const [hoveredTech, setHoveredTech] = useState(null)
  
  const allTech = [...techStack.primary, ...techStack.secondary]

  return (
    <div className="bento-card h-full p-6 flex flex-col overflow-hidden relative">
      <h3 className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4 relative z-10">
        Tech Orbit
      </h3>

      {/* Orbital visualization */}
      <div className="flex-1 relative flex items-center justify-center">
        {/* Orbit rings */}
        <div className="absolute w-24 h-24 rounded-full border border-gray-200 dark:border-gray-700/50 opacity-50" />
        <div className="absolute w-40 h-40 rounded-full border border-gray-200 dark:border-gray-700/30 opacity-30" />
        <div className="absolute w-56 h-56 rounded-full border border-gray-200 dark:border-gray-700/20 opacity-20" />
        
        {/* Center logo */}
        <motion.div
          animate={{ 
            rotate: 360,
            boxShadow: [
              '0 0 20px rgba(99, 102, 241, 0.3)',
              '0 0 40px rgba(99, 102, 241, 0.5)',
              '0 0 20px rgba(99, 102, 241, 0.3)',
            ]
          }}
          transition={{ 
            rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
            boxShadow: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
          }}
          className="relative w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg z-10"
        >
          <span className="text-white font-bold text-lg">AC</span>
        </motion.div>

        {/* Orbiting tech icons */}
        {allTech.map((tech, index) => {
          const isInner = index < 4
          const radius = isInner ? 48 : 80
          const duration = isInner ? 12 : 18
          const startAngle = (index % 4) * 90
          
          return (
            <motion.div
              key={tech.name}
              className="absolute"
              animate={{ rotate: 360 }}
              transition={{
                duration: duration,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                width: radius * 2,
                height: radius * 2,
              }}
            >
              <motion.div
                className="absolute"
                style={{
                  transform: `rotate(${startAngle}deg) translateX(${radius}px)`,
                }}
                animate={{ rotate: -360 }}
                transition={{
                  duration: duration,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <motion.div
                  onMouseEnter={() => setHoveredTech(tech.name)}
                  onMouseLeave={() => setHoveredTech(null)}
                  whileHover={{ scale: 1.4, zIndex: 50 }}
                  className="w-8 h-8 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center cursor-pointer shadow-md hover:shadow-xl transition-shadow"
                  style={{
                    boxShadow: hoveredTech === tech.name ? `0 0 20px ${tech.color}60` : undefined,
                  }}
                >
                  <span className="text-sm">{tech.icon}</span>
                </motion.div>
              </motion.div>
            </motion.div>
          )
        })}
      </div>

      {/* Hovered tech name tooltip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ 
          opacity: hoveredTech ? 1 : 0,
          y: hoveredTech ? 0 : 10
        }}
        className="text-center mt-2"
      >
        <span className="text-sm font-medium text-indigo-500 dark:text-indigo-400">
          {hoveredTech || '\u00A0'}
        </span>
      </motion.div>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-1.5 mt-3 justify-center relative z-10">
        {techStack.primary.slice(0, 4).map((tech) => (
          <motion.span
            key={tech.name}
            whileHover={{ scale: 1.05, y: -1 }}
            className="px-2 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 cursor-default"
          >
            {tech.name}
          </motion.span>
        ))}
      </div>
    </div>
  )
}

export default TechOrbitCard
