import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { 
  panelReveal, 
  statItemReveal, 
  statsContainerReveal,
  durations,
  easings 
} from '../utils/motion'

const { character, stats, ui } = siteConfig

const CharacterPanel = () => {
  const xpPercentage = (character.xp.current / character.xp.max) * 100
  const hpPercentage = (character.hp.current / character.hp.max) * 100
  const mpPercentage = (character.mp.current / character.mp.max) * 100

  return (
    <motion.div 
      className="grid md:grid-cols-2 gap-6"
      variants={panelReveal}
      initial="hidden"
      animate="visible"
    >
      {/* Character Info */}
      <div className="rpg-panel p-6">
        <div className="panel-corner tl" />
        <div className="panel-corner tr" />
        <div className="panel-corner bl" />
        <div className="panel-corner br" />

        <div className="flex gap-6">
          {/* Avatar */}
          <div className="w-32 h-32 rpg-panel flex items-center justify-center text-6xl animate-float">
            {character.avatar}
          </div>

          {/* Info */}
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-rpg-gold mb-1">{character.name}</h2>
            <p className="text-rpg-muted mb-4">Class: {character.class}</p>

            {/* Level & XP */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span>Level {character.level}</span>
                <span className="pixel-text text-xs">
                  {character.xp.current.toLocaleString()} / {character.xp.max.toLocaleString()} XP
                </span>
              </div>
              <div className="stat-bar xp">
                <motion.div 
                  className="stat-bar-fill" 
                  initial={{ width: 0 }}
                  animate={{ width: `${xpPercentage}%` }}
                  transition={{ delay: 0.5, duration: durations.epic, ease: easings.epicReveal }}
                />
              </div>
            </div>

            {/* Health & Mana */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>❤️ {character.hp.label}</span>
                  <span className="pixel-text">{character.hp.current}/{character.hp.max}</span>
                </div>
                <div className="stat-bar health">
                  <motion.div 
                    className="stat-bar-fill" 
                    initial={{ width: 0 }}
                    animate={{ width: `${hpPercentage}%` }}
                    transition={{ delay: 0.6, duration: durations.slow, ease: easings.epicReveal }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>💧 {character.mp.label}</span>
                  <span className="pixel-text">{character.mp.current}/{character.mp.max}</span>
                </div>
                <div className="stat-bar mana">
                  <motion.div 
                    className="stat-bar-fill" 
                    initial={{ width: 0 }}
                    animate={{ width: `${mpPercentage}%` }}
                    transition={{ delay: 0.7, duration: durations.slow, ease: easings.epicReveal }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="mt-6 p-4 bg-rpg-bg rounded">
          <p className="text-rpg-muted text-sm">{character.bio}</p>
        </div>

        {/* Status */}
        {character.status && (
          <div className="mt-4 flex items-center gap-2 text-sm">
            <span>{character.status.icon}</span>
            <span className="text-rpg-muted">{character.status.label}:</span>
            <span className="text-rpg-xp font-medium">{character.status.value}</span>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="rpg-panel p-6">
        <div className="panel-corner tl" />
        <div className="panel-corner tr" />
        <div className="panel-corner bl" />
        <div className="panel-corner br" />

        <h3 className="text-xl font-bold text-rpg-gold mb-6">Attributes</h3>

        <motion.div 
          className="space-y-4"
          variants={statsContainerReveal}
          initial="hidden"
          animate="visible"
        >
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.name}
              className="flex items-center gap-4"
              variants={statItemReveal}
            >
              <div className="w-10 h-10 bg-rpg-bg rounded flex items-center justify-center text-xl">
                {stat.icon}
              </div>
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span>{stat.name}</span>
                  <span className="text-rpg-gold pixel-text text-xs">{stat.value}</span>
                </div>
                <div className="h-2 bg-rpg-bg rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-rpg-gold to-yellow-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${stat.value}%` }}
                    transition={{ delay: i * 0.1 + 0.3, duration: durations.slow, ease: easings.epicReveal }}
                  />
                </div>
                <p className="text-xs text-rpg-muted mt-1">{stat.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}

export default CharacterPanel
