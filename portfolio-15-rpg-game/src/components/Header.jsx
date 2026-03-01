import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { panelReveal } from '../utils/motion'

const { identity, player } = siteConfig

const Header = () => {
  return (
    <motion.header 
      className="max-w-6xl mx-auto mb-8"
      variants={panelReveal}
      initial="hidden"
      animate="visible"
    >
      <div className="rpg-panel p-4">
        <div className="panel-corner tl" />
        <div className="panel-corner tr" />
        <div className="panel-corner bl" />
        <div className="panel-corner br" />

        <div className="flex justify-between items-center">
          {/* Title */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-rpg-gold/20 rounded-lg flex items-center justify-center text-2xl">
              ⚔️
            </div>
            <div>
              <h1 className="text-2xl font-bold text-rpg-gold">{identity.subtitle}</h1>
              <p className="text-xs text-rpg-muted">{identity.title}</p>
            </div>
          </div>

          {/* Player Info */}
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-sm text-rpg-muted">Gold</div>
              <div className="text-rpg-gold font-bold pixel-text">💰 {player.gold.toLocaleString()}</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-rpg-muted">Level</div>
              <div className="text-rpg-gold font-bold pixel-text">⭐ {player.level}</div>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

export default Header
