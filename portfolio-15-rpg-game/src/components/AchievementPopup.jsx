import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { achievementPopup } from '../utils/motion'

const { achievements } = siteConfig

const AchievementPopup = ({ title, description, onClose }) => {
  const achievementData = achievements.find(a => a.title === title) || achievements[0]

  return (
    <motion.div
      className="fixed top-8 left-1/2 -translate-x-1/2 z-50"
      variants={achievementPopup}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <div className="rpg-panel p-4 pr-8 flex items-center gap-4 animate-pulse-glow text-rpg-gold">
        <div className="panel-corner tl" />
        <div className="panel-corner tr" />
        <div className="panel-corner bl" />
        <div className="panel-corner br" />

        <div className="text-4xl">{achievementData.icon || '🏆'}</div>
        <div>
          <div className="text-xs text-rpg-muted uppercase tracking-wider">
            {achievementData.unlockLabel || 'Achievement Unlocked!'}
          </div>
          <h3 className="font-bold text-lg">{title}</h3>
          <p className="text-sm text-rpg-muted">{description}</p>
        </div>

        <button 
          onClick={onClose}
          className="absolute top-2 right-2 text-rpg-muted hover:text-rpg-text"
        >
          ✕
        </button>
      </div>
    </motion.div>
  )
}

export default AchievementPopup
