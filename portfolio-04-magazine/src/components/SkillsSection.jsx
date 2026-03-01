import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { skillCategories, skillsConfig, animationConfig } from '../data/portfolio'

// Animated skill tag with hover effect
const SkillTag = ({ skill, delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false)
  
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.05, y: -2 }}
      className="px-4 md:px-6 py-2 md:py-3 border border-mag-black/20 text-base md:text-lg font-display hover:bg-mag-black hover:text-mag-white transition-all duration-300 cursor-default relative overflow-hidden"
    >
      <motion.span
        className="absolute inset-0 bg-mag-black"
        initial={{ x: '-100%' }}
        animate={{ x: isHovered ? '0%' : '-100%' }}
        transition={{ duration: 0.3 }}
      />
      <span className="relative z-10">{skill}</span>
    </motion.span>
  )
}

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 md:py-32 lg:py-48">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-6 md:gap-8">
          {/* Left column */}
          <div className="col-span-12 md:col-span-4 lg:col-span-3">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="editorial-number text-6xl md:text-8xl"
            >
              {skillsConfig.sectionNumber}
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sm tracking-widest uppercase mt-4"
            >
              {skillsConfig.sectionTitle}
            </motion.h2>
          </div>

          {/* Right column */}
          <div className="col-span-12 md:col-span-8 lg:col-span-9">
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-display font-display leading-tight mb-12 md:mb-16"
            >
              {skillsConfig.headline}
            </motion.p>

            {/* Skill categories */}
            <div className="space-y-8 md:space-y-12">
              {skillCategories.map((category, i) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, ease: animationConfig.ease.smooth }}
                  className="border-t border-mag-black/10 pt-6 md:pt-8"
                >
                  <motion.h3 
                    className="text-sm tracking-widest uppercase mb-4 md:mb-6 opacity-50 flex items-center gap-2"
                    whileInView={{ opacity: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: 20 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + 0.2 }}
                      className="h-px bg-mag-black/30"
                    />
                    {category.title}
                  </motion.h3>
                  <div className="flex flex-wrap gap-3 md:gap-4">
                    {category.skills.map((skill, j) => (
                      <SkillTag 
                        key={skill} 
                        skill={skill} 
                        delay={i * 0.1 + j * 0.05}
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
