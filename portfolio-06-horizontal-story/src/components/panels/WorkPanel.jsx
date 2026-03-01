import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { siteConfig } from '../../data/portfolio.config'

const WorkPanel = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const [hoveredProject, setHoveredProject] = useState(null)
  const { projects, chapters } = siteConfig

  return (
    <div ref={ref} className="w-full h-full flex items-center relative overflow-hidden">
      <div className="chapter-number right-20 top-20">{chapters[3].number}</div>

      {/* Dynamic background glow based on hovered project */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: hoveredProject 
            ? `radial-gradient(circle at 50% 100%, ${projects.items.find(p => p.id === hoveredProject)?.color}15, transparent 50%)`
            : 'none',
        }}
        transition={{ duration: 0.5 }}
      />

      <div className="w-full px-20">
        {/* Header */}
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.p 
            className="text-story-accent uppercase tracking-[0.3em] mb-4 text-sm font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            {projects.chapterLabel}
          </motion.p>
          <h2 className="font-display text-5xl md:text-6xl font-bold overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: 80, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              {projects.headline.prefix}{' '}
            </motion.span>
            <motion.span
              className="inline-block text-outline text-story-accent"
              initial={{ y: 80, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              {projects.headline.highlight}
            </motion.span>
          </h2>
        </motion.div>

        {/* Projects */}
        <div className="flex gap-8">
          {projects.items.map((project, i) => (
            <motion.a
              key={project.id}
              href={project.link}
              className="flex-1 relative group cursor-pointer block"
              initial={{ opacity: 0, y: 50, rotateY: -10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{ 
                delay: 0.4 + i * 0.15, 
                duration: 0.6,
                ease: [0.23, 1, 0.32, 1]
              }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{ perspective: 1000 }}
            >
              {/* Project card */}
              <motion.div 
                className="relative h-80 p-6 bg-gradient-to-br from-white/5 to-transparent
                           border border-white/10 rounded-2xl overflow-hidden"
                whileHover={{ 
                  scale: 1.02,
                  transition: { type: 'spring', stiffness: 300, damping: 20 }
                }}
                style={{
                  borderColor: hoveredProject === project.id ? project.color : undefined,
                  boxShadow: hoveredProject === project.id 
                    ? `0 30px 60px -20px ${project.color}40` 
                    : undefined
                }}
              >
                {/* Year badge */}
                <motion.div 
                  className="absolute top-4 right-4 px-3 py-1 text-xs font-bold rounded-full"
                  style={{ backgroundColor: project.color + '30', color: project.color }}
                  whileHover={{ scale: 1.1 }}
                >
                  {project.year}
                </motion.div>

                {/* Floating number */}
                <motion.div
                  className="absolute top-4 left-4 font-display text-6xl font-bold opacity-5"
                  animate={hoveredProject === project.id ? {
                    opacity: 0.15,
                    scale: 1.1,
                  } : {
                    opacity: 0.05,
                    scale: 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {(i + 1).toString().padStart(2, '0')}
                </motion.div>

                {/* Content */}
                <div className="h-full flex flex-col justify-end relative z-10">
                  <motion.h3 
                    className="font-display text-3xl font-bold mb-1"
                    animate={hoveredProject === project.id ? {
                      x: 10,
                    } : { x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {project.title}
                  </motion.h3>
                  <motion.p 
                    className="text-sm font-medium mb-3"
                    style={{ color: project.color }}
                  >
                    {project.subtitle}
                  </motion.p>
                  
                  <motion.p 
                    className="text-story-muted text-sm mb-4 leading-relaxed"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ 
                      opacity: hoveredProject === project.id ? 1 : 0,
                      height: hoveredProject === project.id ? 'auto' : 0
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {project.description}
                  </motion.p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, j) => (
                      <motion.span 
                        key={tech}
                        className="px-2 py-1 text-xs bg-white/10 rounded"
                        initial={{ opacity: 0, y: 10 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.6 + i * 0.1 + j * 0.05 }}
                        whileHover={{ 
                          backgroundColor: project.color + '30',
                          color: project.color,
                        }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* View project hint */}
                  <motion.div
                    className="absolute bottom-6 right-6 flex items-center gap-2 text-sm"
                    style={{ color: project.color }}
                    initial={{ opacity: 0, x: -10 }}
                    animate={hoveredProject === project.id ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span>View Project</span>
                    <motion.span
                      animate={hoveredProject === project.id ? { x: [0, 5, 0] } : {}}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.div>
                </div>

                {/* Background gradient */}
                <motion.div
                  className="absolute inset-0 -z-10"
                  style={{
                    background: `radial-gradient(circle at bottom, ${project.color}20, transparent 60%)`
                  }}
                  animate={{
                    opacity: hoveredProject === project.id ? 1 : 0.3
                  }}
                />

                {/* Shimmer effect on hover */}
                <motion.div
                  className="absolute inset-0 -z-5 opacity-0 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(110deg, transparent 25%, ${project.color}10 50%, transparent 75%)`,
                    backgroundSize: '200% 100%',
                  }}
                  animate={hoveredProject === project.id ? {
                    backgroundPosition: ['200% 0', '-200% 0'],
                  } : {}}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                />
              </motion.div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default WorkPanel
