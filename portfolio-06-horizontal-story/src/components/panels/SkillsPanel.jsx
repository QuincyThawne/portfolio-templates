import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { siteConfig } from '../../data/portfolio.config'
import { GradientText } from '../AnimatedText'

const SkillsPanel = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const { skills, chapters } = siteConfig

  return (
    <div ref={ref} className="w-full h-full flex items-center relative">
      <div className="chapter-number left-10 bottom-10">{chapters[2].number}</div>

      {/* Floating background shapes */}
      <motion.div
        className="absolute top-20 right-20 w-64 h-64 bg-story-accent/5 rounded-full blur-3xl"
        animate={isInView ? {
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        } : {}}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-20 left-1/4 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl"
        animate={isInView ? {
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        } : {}}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      <div className="w-full px-20">
        {/* Header */}
        <motion.div 
          className="mb-16 text-center"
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
            {skills.chapterLabel}
          </motion.p>
          <h2 className="font-display text-5xl md:text-6xl font-bold overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: 80, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              {skills.headline.prefix}{' '}
            </motion.span>
            <motion.span
              className="inline-block"
              initial={{ y: 80, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              <GradientText>{skills.headline.highlight}</GradientText>
            </motion.span>
          </h2>
          <motion.p 
            className="text-story-muted mt-4 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            {skills.subtitle}
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {skills.categories.map((skill, i) => (
            <motion.div
              key={skill.category}
              className="relative group"
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ 
                delay: 0.4 + i * 0.1, 
                duration: 0.6,
                ease: [0.23, 1, 0.32, 1] 
              }}
              style={{ perspective: 1000 }}
            >
              {/* Card */}
              <motion.div 
                className="p-6 bg-gradient-to-br from-white/5 to-transparent 
                           border border-white/10 rounded-xl backdrop-blur-sm
                           transition-all duration-500 group-hover:border-white/30"
                whileHover={{ 
                  y: -8,
                  transition: { type: 'spring', stiffness: 300, damping: 20 }
                }}
                style={{
                  boxShadow: `0 20px 50px -20px ${skill.color}30`
                }}
              >
                {/* Icon with floating animation */}
                <motion.div 
                  className="text-4xl mb-4"
                  animate={isInView ? {
                    y: [0, -5, 0],
                    rotate: [0, 5, 0],
                  } : {}}
                  transition={{
                    duration: 3 + i * 0.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  {skill.icon}
                </motion.div>

                {/* Category */}
                <h3 
                  className="font-display text-xl font-bold mb-4 transition-colors duration-300 group-hover:brightness-125"
                  style={{ color: skill.color }}
                >
                  {skill.category}
                </h3>

                {/* Items */}
                <ul className="space-y-2">
                  {skill.items.map((item, j) => (
                    <motion.li
                      key={item}
                      className="text-story-muted flex items-center gap-2 group-hover:text-story-light transition-colors"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.6 + i * 0.1 + j * 0.05 }}
                    >
                      <motion.span 
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: skill.color }}
                        whileHover={{ scale: 2 }}
                      />
                      {item}
                    </motion.li>
                  ))}
                </ul>

                {/* Glow effect */}
                <motion.div 
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at center, ${skill.color}, transparent 70%)` }}
                />

                {/* Border glow on hover */}
                <motion.div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ 
                    boxShadow: `inset 0 0 20px ${skill.color}20, 0 0 30px ${skill.color}15`
                  }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SkillsPanel
