import { motion } from 'framer-motion'

const ProjectCard = ({ title, description, color, emoji }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`bento-card h-full p-6 ${color} text-white flex flex-col justify-between cursor-pointer group`}
    >
      {/* Emoji */}
      <motion.div
        className="text-5xl"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        {emoji}
      </motion.div>
      
      {/* Content */}
      <div>
        <h3 className="text-xl font-bold mb-1">{title}</h3>
        <p className="text-white/80 text-sm">{description}</p>
      </div>
      
      {/* Arrow */}
      <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
        <span className="text-lg">→</span>
      </div>
    </motion.div>
  )
}

export default ProjectCard
