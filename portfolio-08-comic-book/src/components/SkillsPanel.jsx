import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { siteConfig } from '../data/portfolio.config'
import { ComicPanel, ActionText } from './ui'
import { easings, getColorValue } from '../utils/motion'

const SkillsPanel = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const { skills } = siteConfig

  return (
    <section id="skills" className="mb-8" ref={ref}>
      <div className="grid md:grid-cols-2 gap-4">
        {/* Title panel */}
        <motion.div 
          className="comic-panel p-6 starburst flex items-center justify-center"
          initial={{ opacity: 0, rotate: -5 }}
          animate={isInView ? { opacity: 1, rotate: 0 } : {}}
          transition={{ ease: easings.bounce }}
        >
          <div className="transform rotate-3">
            <h2 className="font-comic text-4xl md:text-6xl action-text text-comic-red">
              {skills.panelTitle.map((line, i) => (
                <span key={i}>
                  {line}
                  {i < skills.panelTitle.length - 1 && <br />}
                </span>
              ))}
            </h2>
          </div>
        </motion.div>

        {/* Skills bars panel */}
        <ComicPanel 
          className="p-6" 
          color="white"
          panelNumber={skills.panelNumber}
          delay={0.2}
          animate={isInView}
        >
          <div className="pt-4 space-y-4">
            {skills.technical.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, ease: easings.smooth }}
              >
                <div className="flex justify-between mb-1 font-comic">
                  <span>{skill.name}</span>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.8 + i * 0.05 }}
                  >
                    {skill.level}%
                  </motion.span>
                </div>
                <div className="h-6 border-3 border-comic-black bg-white overflow-hidden">
                  <motion.div
                    className="h-full halftone"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.8, ease: easings.smooth }}
                    style={{ backgroundColor: getColorValue(skill.color) }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </ComicPanel>
      </div>

      {/* Tool icons */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mt-4">
        {skills.tools.map((tool, i) => (
          <motion.div
            key={tool.name}
            className="comic-panel p-4 bg-white text-center hover:bg-comic-yellow transition-colors cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 + i * 0.05, ease: easings.smooth }}
            whileHover={{ scale: 1.05, rotate: [-2, 2, -2, 0] }}
          >
            <motion.div 
              className="text-3xl mb-1"
              whileHover={{ scale: 1.2 }}
            >
              {tool.icon}
            </motion.div>
            <div className="font-comic text-sm">{tool.name}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default SkillsPanel
