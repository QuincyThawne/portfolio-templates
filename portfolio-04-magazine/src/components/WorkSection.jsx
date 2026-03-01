import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { projects, workConfig, animationConfig } from '../data/portfolio'

// Project card with image preview on hover
const ProjectCard = ({ project, index, isHovered, onHover, onLeave }) => {
  return (
    <motion.article
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className="group border-b border-mag-white/20 py-6 md:py-8 cursor-pointer relative"
    >
      {/* Background image preview on hover (desktop only) */}
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ 
          opacity: isHovered ? 0.15 : 0,
          scale: isHovered ? 1 : 1.1,
        }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 overflow-hidden pointer-events-none hidden md:block"
      >
        {project.image && (
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover"
          />
        )}
      </motion.div>

      <div className="grid grid-cols-12 gap-4 items-center relative z-10">
        {/* Number */}
        <div className="col-span-2 md:col-span-1">
          <motion.span 
            className="font-mono text-sm opacity-50"
            animate={{ opacity: isHovered ? 1 : 0.5 }}
          >
            {project.number}
          </motion.span>
        </div>

        {/* Title */}
        <div className="col-span-10 md:col-span-4">
          <motion.h3
            animate={{ x: isHovered ? 20 : 0 }}
            transition={{ duration: 0.3, ease: animationConfig.ease.smooth }}
            className="text-2xl md:text-3xl lg:text-4xl font-display font-semibold"
          >
            {project.title}
          </motion.h3>
        </div>

        {/* Category */}
        <div className="col-span-6 md:col-span-3 hidden md:block">
          <motion.span 
            className="text-sm"
            animate={{ opacity: isHovered ? 1 : 0.7 }}
          >
            {project.category}
          </motion.span>
        </div>

        {/* Year */}
        <div className="col-span-3 md:col-span-2 hidden md:block">
          <span className="text-sm opacity-50">{project.year}</span>
        </div>

        {/* Arrow */}
        <div className="col-span-12 md:col-span-2 flex justify-end">
          <motion.span
            animate={{ 
              x: isHovered ? 10 : 0,
              opacity: isHovered ? 1 : 0.5,
              rotate: isHovered ? -45 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="text-2xl"
          >
            →
          </motion.span>
        </div>
      </div>

      {/* Description - shows on hover */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ 
          height: isHovered ? 'auto' : 0,
          opacity: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="flex flex-wrap items-center gap-4 pt-4">
          <p className="text-sm opacity-70 max-w-xl flex-1">
            {project.description}
          </p>
          {project.tags && (
            <div className="flex gap-2">
              {project.tags.slice(0, 3).map((tag, i) => (
                <span 
                  key={i}
                  className="text-xs px-2 py-1 border border-mag-white/20 rounded-full opacity-60"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.article>
  )
}

const WorkSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const containerRef = useRef(null)

  return (
    <section id="work" ref={containerRef} className="py-24 md:py-32 lg:py-48 bg-mag-black text-mag-white">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="grid grid-cols-12 gap-6 md:gap-8 mb-12 md:mb-16">
          <div className="col-span-12 md:col-span-4 lg:col-span-3">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="editorial-number text-6xl md:text-8xl text-mag-white/30"
            >
              {workConfig.sectionNumber}
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sm tracking-widest uppercase mt-4"
            >
              {workConfig.sectionTitle}
            </motion.h2>
          </div>
          <div className="col-span-12 md:col-span-8 lg:col-span-6">
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-display font-display leading-tight"
            >
              {workConfig.headline}
            </motion.p>
          </div>
        </div>

        {/* Projects list */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-mag-white/20"
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
              isHovered={hoveredIndex === index}
              onHover={() => setHoveredIndex(index)}
              onLeave={() => setHoveredIndex(null)}
            />
          ))}
        </motion.div>

        {/* View all link */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 md:mt-12 text-right"
        >
          <motion.a 
            href={workConfig.viewAllLink || '#'} 
            className="inline-flex items-center gap-2 text-sm tracking-widest uppercase group"
            whileHover={{ x: 10 }}
          >
            <span className="relative">
              {workConfig.viewAllText}
              <motion.span 
                className="absolute left-0 bottom-0 w-0 h-px bg-mag-white group-hover:w-full transition-all duration-300"
              />
            </span>
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default WorkSection
