import { motion } from 'framer-motion'
import { siteConfig, getSkillsByCategory, getRarityClass, getRarityBorderClass, getRarityBgClass } from '../data/portfolio.config'
import { panelReveal, skillCardReveal, durations, easings } from '../utils/motion'

const { skillCategories, skillRarityLegend, ui } = siteConfig

const SkillTree = () => {
  return (
    <motion.div 
      className="rpg-panel p-6"
      variants={panelReveal}
      initial="hidden"
      animate="visible"
    >
      <div className="panel-corner tl" />
      <div className="panel-corner tr" />
      <div className="panel-corner bl" />
      <div className="panel-corner br" />

      <h2 className="text-2xl font-bold text-rpg-gold mb-6">{ui.skillTreeTitle}</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {skillCategories.map((category) => (
          <div key={category.id} className="rpg-panel p-4">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span>{category.icon}</span>
              {category.name}
            </h3>

            <div className="space-y-3">
              {getSkillsByCategory(category.id).map((skill, i) => (
                <motion.div
                  key={skill.id}
                  className={`p-3 rounded bg-rpg-bg border-2 cursor-pointer transition-all hover:scale-105 ${getRarityBorderClass(skill.type)}`}
                  variants={skillCardReveal}
                  initial="hidden"
                  animate="visible"
                  custom={i}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{skill.icon}</span>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <span className={`font-medium ${getRarityClass(skill.type)}`}>
                          {skill.name}
                        </span>
                        <span className="pixel-text text-xs text-rpg-gold">
                          {ui.levelPrefix}{skill.level}
                        </span>
                      </div>
                      <div className="h-1.5 bg-rpg-panel rounded-full mt-1 overflow-hidden">
                        <motion.div
                          className={`h-full ${getRarityBgClass(skill.type)}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ delay: i * 0.1 + 0.3, duration: durations.slow, ease: easings.epicReveal }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 flex justify-center gap-6 text-sm">
        {skillRarityLegend.map((item) => (
          <span key={item.type} className={getRarityClass(item.type)}>
            {item.symbol} {item.label}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default SkillTree
