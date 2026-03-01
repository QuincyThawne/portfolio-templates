import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { siteConfig } from '../data/portfolio.config'
import { GlassCard, GradientText } from './ui'
import { easings } from '../utils/motion'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const { about } = siteConfig

  return (
    <section id="about" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image/Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
            animate={isInView ? { opacity: 1, x: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.8, ease: easings.elegant }}
          >
            <GlassCard variant="strong" className="p-8 relative overflow-hidden" hoverable={false}>
              {/* Avatar placeholder */}
              <motion.div 
                className="aspect-square rounded-2xl bg-gradient-to-br from-aurora-pink/20 to-aurora-purple/20 flex items-center justify-center text-9xl"
                animate={isInView ? {
                  scale: [1, 1.02, 1],
                } : {}}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                {about.avatar}
              </motion.div>

              {/* Floating badge */}
              <motion.div
                className="absolute -top-4 -right-4 glass-pink px-4 py-2 rounded-full"
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { 
                  opacity: 1, 
                  scale: 1,
                  y: [0, -10, 0],
                } : {}}
                transition={{ 
                  opacity: { delay: 0.5 },
                  scale: { delay: 0.5 },
                  y: { repeat: Infinity, duration: 3, ease: 'easeInOut' },
                }}
              >
                <span className="text-sm font-medium">{about.stats[0].value} years exp</span>
              </motion.div>

              {/* Decorative elements */}
              <motion.div 
                className="absolute -bottom-2 -left-2 w-20 h-20 bg-aurora-purple/30 rounded-full blur-xl"
                animate={isInView ? {
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.5, 0.3],
                } : {}}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div 
                className="absolute -top-2 -right-2 w-16 h-16 bg-aurora-blue/30 rounded-full blur-xl"
                animate={isInView ? {
                  scale: [1, 1.4, 1],
                  opacity: [0.3, 0.6, 0.3],
                } : {}}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              />
            </GlassCard>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
            animate={isInView ? { opacity: 1, x: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: easings.elegant }}
          >
            <motion.span 
              className="text-aurora-pink font-medium mb-4 block"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              {about.sectionLabel}
            </motion.span>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: 60, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.4, duration: 0.6, ease: easings.elegant }}
              >
                {about.headline.line1}
              </motion.span>
              <motion.span
                className="block"
                initial={{ y: 60, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.6, ease: easings.elegant }}
              >
                <GradientText>{about.headline.line2}</GradientText>
              </motion.span>
            </h2>

            {about.description.map((paragraph, i) => (
              <motion.p 
                key={i}
                className={`${i === 0 ? 'text-white/60 text-lg' : 'text-white/60'} leading-relaxed ${i < about.description.length - 1 ? 'mb-6' : 'mb-8'}`}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                {paragraph}
              </motion.p>
            ))}

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {about.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ delay: 0.7 + i * 0.1 }}
                >
                  <GlassCard className="p-4 text-center" glowOnHover>
                    <motion.div 
                      className="text-2xl font-bold gradient-text"
                      animate={isInView ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ delay: 1 + i * 0.1, duration: 0.5 }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-xs text-white/50">{stat.label}</div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
