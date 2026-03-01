import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { siteConfig } from '../data/portfolio.config'
import { GlassCard, MagneticButton, GradientText } from './ui'
import { easings, getGradient } from '../utils/motion'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [hoveredId, setHoveredId] = useState(null)
  const { projects } = siteConfig

  return (
    <section id="projects" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ease: easings.elegant }}
        >
          <motion.span 
            className="text-aurora-purple font-medium mb-4 block"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            {projects.sectionLabel}
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: 60, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.6, ease: easings.elegant }}
            >
              {projects.headline.prefix}{' '}
            </motion.span>
            <motion.span
              className="inline-block"
              initial={{ y: 60, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.6, ease: easings.elegant }}
            >
              <GradientText>{projects.headline.highlight}</GradientText>
            </motion.span>
          </h2>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.items.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
              animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ delay: 0.2 + i * 0.1, ease: easings.elegant }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <GlassCard 
                variant={project.color} 
                className="p-8 relative overflow-hidden cursor-pointer h-full"
                glowOnHover
              >
                {/* Animated glow effect */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: hoveredId === project.id ? 0.15 : 0,
                    scale: hoveredId === project.id ? 1.02 : 1
                  }}
                  transition={{ duration: 0.4 }}
                  style={{
                    background: getGradient(project.color)
                  }}
                />

                {/* Category badge */}
                <motion.div 
                  className="inline-flex px-3 py-1 rounded-full text-sm mb-4"
                  style={{ background: getGradient(project.color), backgroundSize: '200% 200%' }}
                  animate={{
                    backgroundPosition: hoveredId === project.id ? ['0% 50%', '100% 50%', '0% 50%'] : '0% 50%'
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {project.category}
                </motion.div>

                {/* Content */}
                <motion.h3 
                  className="text-2xl font-bold mb-3"
                  animate={{ 
                    x: hoveredId === project.id ? 5 : 0
                  }}
                  transition={{ ease: easings.elegant }}
                >
                  {project.title}
                </motion.h3>
                <p className="text-white/60 mb-6">{project.description}</p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIdx) => (
                    <motion.span
                      key={tech}
                      className="px-3 py-1 glass text-sm rounded-full text-white/70"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.4 + i * 0.1 + techIdx * 0.05 }}
                      whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Action */}
                <motion.a
                  href={project.link}
                  className="flex items-center gap-2 text-white/80 group"
                  animate={{ x: hoveredId === project.id ? 10 : 0 }}
                  transition={{ ease: easings.elegant }}
                >
                  <span>View Project</span>
                  <motion.span
                    animate={{ x: hoveredId === project.id ? 5 : 0 }}
                    transition={{ ease: easings.elegant }}
                  >
                    →
                  </motion.span>
                </motion.a>

                {/* Decorative corner glow */}
                <motion.div 
                  className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full opacity-20 blur-2xl pointer-events-none"
                  style={{ background: getGradient(project.color) }}
                  animate={{
                    scale: hoveredId === project.id ? 1.3 : 1,
                    opacity: hoveredId === project.id ? 0.3 : 0.2
                  }}
                  transition={{ ease: easings.elegant }}
                />
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* View all button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, ease: easings.elegant }}
        >
          <MagneticButton>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 glass rounded-full font-medium hover:bg-white/10 transition-all"
            >
              {projects.viewAllText}
              <span>→</span>
            </a>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
