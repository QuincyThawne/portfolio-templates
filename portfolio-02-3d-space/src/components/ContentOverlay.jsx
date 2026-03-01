import { motion } from 'framer-motion'
import { about, work, skills, contact } from '../data/portfolio'

// Map section IDs to their corresponding data
const contentData = {
  about,
  work,
  skills,
  contact,
}

const ContentOverlay = ({ section, onClose }) => {
  const data = contentData[section]

  const renderContent = () => {
    switch (section) {
      case 'about':
        return (
          <div className="space-y-6">
            <p className="text-white/80 text-base md:text-lg leading-relaxed whitespace-pre-line">
              {data.content}
            </p>
            <div className="grid grid-cols-3 gap-2 md:gap-4 pt-4">
              {data.stats.map((stat, i) => (
                <motion.div 
                  key={i} 
                  className="text-center glass rounded-lg p-3"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <div className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-white/50 text-xs md:text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        )

      case 'work':
        return (
          <div className="grid gap-3 md:gap-4">
            {data.projects.map((project, i) => (
              <motion.a
                key={i}
                href={project.link || '#'}
                target={project.link ? '_blank' : undefined}
                rel={project.link ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-3 md:p-4 hover:bg-white/10 transition-all cursor-pointer group block"
              >
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="text-3xl md:text-4xl">{project.image}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base md:text-lg font-semibold text-white group-hover:text-void-pink transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-white/60 text-xs md:text-sm mb-2 line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-1.5 md:gap-2">
                      {project.tech.slice(0, 4).map((tech, j) => (
                        <span 
                          key={j}
                          className="px-2 py-0.5 md:py-1 text-xs rounded-full bg-void-purple/20 text-void-purple"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="px-2 py-0.5 md:py-1 text-xs rounded-full bg-white/10 text-white/50">
                          +{project.tech.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        )

      case 'skills':
        return (
          <div className="space-y-6">
            {data.categories.map((category, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <h3 className="text-lg font-semibold text-white mb-3">{category.name}</h3>
                <div className="space-y-2">
                  {category.skills.map((skill, j) => (
                    <div key={j}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-white/80">{skill.name}</span>
                        <span className="text-white/50">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.2 + j * 0.1 }}
                          className="h-full rounded-full bg-gradient-to-r from-void-purple to-void-pink"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )

      case 'contact':
        return (
          <div className="space-y-6">
            <p className="text-white/60 text-lg">{data.subtitle}</p>
            
            <a 
              href={`mailto:${data.email}`}
              className="block text-2xl font-bold gradient-text hover:opacity-80 transition-opacity"
            >
              {data.email}
            </a>
            
            <div className="pt-4">
              <p className="text-white/50 text-sm mb-3">Connect with me</p>
              <div className="flex gap-4">
                {data.social.map((link, i) => (
                  <motion.a
                    key={i}
                    href={link.url}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="w-12 h-12 glass rounded-xl flex items-center justify-center text-2xl hover:bg-white/10 transition-all"
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-void-black/80 backdrop-blur-sm" />
      
      {/* Content panel */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: 'spring', damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[85vh] md:max-h-[80vh] glass rounded-2xl p-4 md:p-8 overflow-y-auto"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 md:top-4 md:right-4 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
        >
          <span className="text-white text-lg md:text-xl">×</span>
        </button>

        {/* Header */}
        <div className="mb-4 md:mb-6 pr-8">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-3xl font-display font-bold gradient-text"
          >
            {data.title}
          </motion.h2>
          {data.subtitle && (
            <p className="text-white/60 mt-1 text-sm md:text-base">{data.subtitle}</p>
          )}
        </div>

        {/* Dynamic content */}
        {renderContent()}
      </motion.div>
    </motion.div>
  )
}

export default ContentOverlay
