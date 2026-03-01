import { motion } from 'framer-motion'
import { siteConfig } from '../../data/portfolio.config'
import { panelRevealBottom, itemReveal, progressFill, scaleReveal, hoverScale } from '../../utils/motion'

const SkillsView = () => {
  const { skills } = siteConfig
  const { items, tools, certifications } = skills

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-mono font-bold text-glow">SYSTEM CAPABILITIES</h2>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 gap-4">
        {items.map((skill, i) => (
          <motion.div
            key={skill.name}
            className="panel p-4"
            {...itemReveal(i, 0)}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-mono text-sm text-ship-text">{skill.name}</span>
              <span className="font-mono text-xs text-ship-glow">{skill.level}%</span>
            </div>
            <div className="progress-bar">
              <motion.div
                className="progress-fill"
                {...progressFill(skill.level, i * 0.1)}
              />
            </div>
            <div className="text-xs text-ship-muted mt-1">{skill.category}</div>
          </motion.div>
        ))}
      </div>

      {/* Tools Section */}
      <motion.div 
        className="panel p-6"
        {...panelRevealBottom(0.3)}
      >
        <h3 className="font-mono text-sm text-ship-glow mb-4 flex items-center gap-2">
          <span>🔧</span> EQUIPPED TOOLS
        </h3>
        <div className="grid grid-cols-6 gap-4">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              className="panel p-4 text-center hover:border-ship-glow transition-colors cursor-pointer"
              {...scaleReveal(0.4 + i * 0.05)}
              {...hoverScale}
            >
              <div className="text-2xl mb-2">{tool.icon}</div>
              <div className="text-xs text-ship-muted">{tool.name}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Certifications */}
      <motion.div 
        className="panel p-6"
        {...panelRevealBottom(0.4)}
      >
        <h3 className="font-mono text-sm text-ship-glow mb-4 flex items-center gap-2">
          <span>🏆</span> CERTIFICATIONS
        </h3>
        <div className="flex gap-4">
          {certifications.map((cert) => (
            <div key={cert} className="data-display flex items-center gap-2">
              <span className="text-ship-success">✓</span>
              <span>{cert}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default SkillsView
