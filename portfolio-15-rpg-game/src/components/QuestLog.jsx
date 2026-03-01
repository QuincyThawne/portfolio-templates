import { motion } from 'framer-motion'
import { siteConfig, getRewardClass } from '../data/portfolio.config'
import { panelReveal, questItemReveal, durations, easings } from '../utils/motion'

const { quests, questLegend, ui } = siteConfig

const QuestLog = () => {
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

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-rpg-gold">{ui.questLogTitle}</h2>
        <div className="flex gap-4 text-sm">
          {questLegend.map((item) => (
            <span key={item.label} className={item.color}>
              {item.symbol} {item.label}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {quests.map((quest, i) => (
          <motion.div
            key={quest.id}
            className={`quest-item ${quest.type} ${quest.status}`}
            variants={questItemReveal}
            initial="hidden"
            animate="visible"
            custom={i}
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-bold text-lg">{quest.title}</h3>
                <p className="text-sm text-rpg-muted">{quest.description}</p>
              </div>
              <span className={`px-2 py-1 rounded text-xs uppercase ${
                quest.status === 'completed' 
                  ? 'bg-rpg-xp/20 text-rpg-xp' 
                  : 'bg-rpg-gold/20 text-rpg-gold'
              }`}>
                {quest.status}
              </span>
            </div>

            {/* Progress bar for active quests */}
            {quest.status === 'active' && quest.progress && (
              <div className="mb-3">
                <div className="flex justify-between text-xs mb-1">
                  <span>{ui.progressLabel}</span>
                  <span className="pixel-text">{quest.progress}%</span>
                </div>
                <div className="h-2 bg-rpg-bg rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-rpg-gold"
                    initial={{ width: 0 }}
                    animate={{ width: `${quest.progress}%` }}
                    transition={{ delay: i * 0.1 + 0.3, duration: durations.slow, ease: easings.epicReveal }}
                  />
                </div>
              </div>
            )}

            {/* Rewards */}
            <div className="flex items-center gap-4 text-xs">
              <span className="text-rpg-muted">{ui.rewardsLabel}</span>
              {quest.rewards.map((reward, j) => (
                <span 
                  key={j}
                  className={`px-2 py-1 rounded ${getRewardClass(reward)}`}
                >
                  {reward}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default QuestLog
