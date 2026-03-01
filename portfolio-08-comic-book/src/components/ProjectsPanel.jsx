import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { siteConfig } from '../data/portfolio.config'
import { ComicPanel, ComicButton } from './ui'
import { easings, getColorValue } from '../utils/motion'

const ProjectsPanel = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const { projects } = siteConfig

  return (
    <section id="projects" className="mb-8" ref={ref}>
      {/* Title panel */}
      <motion.div 
        className="comic-panel p-6 bg-comic-yellow mb-4"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ ease: easings.bounce }}
      >
        <h2 className="font-comic text-4xl md:text-5xl action-text text-comic-blue text-center">
          {projects.sectionTitle}
        </h2>
      </motion.div>

      {/* Projects grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {projects.items.map((project, i) => (
          <motion.div
            key={project.id}
            className="comic-panel bg-white overflow-hidden group cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + i * 0.1, ease: easings.smooth }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            {/* Header strip */}
            <div 
              className="p-4 border-b-4 border-comic-black flex items-center justify-between"
              style={{ backgroundColor: getColorValue(project.color) }}
            >
              <div>
                <h3 className="font-comic text-2xl text-white action-text">
                  {project.title}
                </h3>
                <p className="font-body text-sm text-white/80">{project.subtitle}</p>
              </div>
              <motion.div 
                className="text-4xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
              >
                {project.emoji}
              </motion.div>
            </div>

            {/* Content */}
            <div className="p-4">
              <p className="font-body text-lg mb-4">{project.description}</p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, techIdx) => (
                  <motion.span 
                    key={tech}
                    className="px-2 py-1 border-2 border-comic-black font-comic text-xs"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 + techIdx * 0.05 }}
                    whileHover={{ scale: 1.05, backgroundColor: getColorValue('yellow') }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <ComicButton 
                  href={project.links.demo}
                  color={getColorValue('yellow')}
                  size="sm"
                >
                  {projects.viewProjectText}
                </ComicButton>
                <ComicButton 
                  href={project.links.github}
                  color="white"
                  size="sm"
                >
                  {projects.githubText}
                </ComicButton>
              </div>
            </div>

            {/* Corner decoration */}
            <motion.div 
              className="absolute -bottom-4 -right-4 w-16 h-16 bg-comic-black text-white font-comic flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-transform"
              whileHover={{ scale: 1.1 }}
            >
              #{String(i + 1).padStart(2, '0')}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default ProjectsPanel
