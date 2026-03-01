import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { siteConfig } from '../data/portfolio.config'
import { GlassCard, GradientText } from './ui'
import { easings, getGradient } from '../utils/motion'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const { skills } = siteConfig

  return (
    <section id="skills" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ease: easings.elegant }}
        >
          <motion.span 
            className="text-aurora-cyan font-medium mb-4 block"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            {skills.sectionLabel}
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: 60, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.6, ease: easings.elegant }}
            >
              {skills.headline.prefix}{' '}
            </motion.span>
            <motion.span
              className="inline-block"
              initial={{ y: 60, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.6, ease: easings.elegant }}
            >
              <GradientText>{skills.headline.highlight}</GradientText>
            </motion.span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Skills bars */}
          <motion.div
            initial={{ opacity: 0, x: -30, filter: 'blur(10px)' }}
            animate={isInView ? { opacity: 1, x: 0, filter: 'blur(0px)' } : {}}
            transition={{ delay: 0.2, ease: easings.elegant }}
          >
            <GlassCard variant="strong" className="p-8" hoverable={false}>
              <h3 className="text-xl font-semibold mb-6">Technical Skills</h3>
              <div className="space-y-5">
                {skills.technical.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.05 }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="text-white/80">{skill.name}</span>
                      <motion.span 
                        className="text-white/50"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.8 + i * 0.05 }}
                      >
                        {skill.level}%
                      </motion.span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ delay: 0.5 + i * 0.05, duration: 1, ease: easings.elegant }}
                        style={{
                          background: getGradient(skill.color)
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Tools grid */}
          <motion.div
            initial={{ opacity: 0, x: 30, filter: 'blur(10px)' }}
            animate={isInView ? { opacity: 1, x: 0, filter: 'blur(0px)' } : {}}
            transition={{ delay: 0.4, ease: easings.elegant }}
          >
            <GlassCard variant="strong" className="p-8 mb-8" hoverable={false}>
              <h3 className="text-xl font-semibold mb-6">Tools & Platforms</h3>
              <div className="grid grid-cols-3 gap-4">
                {skills.tools.map((tool, i) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <GlassCard className="p-4 text-center cursor-default" glowOnHover>
                      <motion.div 
                        className="text-3xl mb-2"
                        whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 0.3 }}
                      >
                        {tool.icon}
                      </motion.div>
                      <div className="text-sm text-white/70">{tool.name}</div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            {/* Extra info card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
            >
              <GlassCard variant="purple" className="p-8" glowOnHover>
                <h3 className="text-xl font-semibold mb-4">{skills.learning.title}</h3>
                <p className="text-white/60 leading-relaxed">
                  {skills.learning.description}
                </p>
              </GlassCard>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Skills
