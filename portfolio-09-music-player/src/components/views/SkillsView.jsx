import { motion } from 'framer-motion'
import { siteConfig } from '../../data/portfolio.config'
import { headerScale, trackReveal, playButtonHover, createStaggerDelay, durations } from '../../utils/motion'

const SkillsView = () => {
  const { skills, identity } = siteConfig
  const { categories, headerEmoji, headerGradient, description } = skills

  // Flatten all tracks from all categories for display
  const allTracks = categories.flatMap(cat => cat.tracks)

  return (
    <div>
      {/* Header */}
      <div className="flex items-end gap-6 mb-8">
        <motion.div 
          className={`w-56 h-56 bg-gradient-to-br ${headerGradient} rounded-lg album-shadow flex items-center justify-center text-8xl`}
          {...headerScale}
        >
          {headerEmoji}
        </motion.div>
        <div>
          <p className="text-xs font-bold uppercase">Playlist</p>
          <h1 className="text-6xl font-bold mt-2 mb-4">Skills Mix</h1>
          <p className="text-player-muted">
            {description} • {allTracks.length} tracks • Updated weekly
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6 mb-8">
        <motion.button 
          className="w-14 h-14 bg-player-accent rounded-full flex items-center justify-center text-black text-xl shadow-lg"
          {...playButtonHover}
        >
          ▶
        </motion.button>
        <button className="text-player-muted hover:text-white">♡</button>
        <button className="text-player-muted hover:text-white">⬇</button>
      </div>

      {/* Track list header */}
      <div className="grid grid-cols-[40px_1fr_1fr_100px_80px] gap-4 px-4 text-player-muted text-sm border-b border-player-subtle pb-2 mb-2">
        <span>#</span>
        <span>TITLE</span>
        <span>PROFICIENCY</span>
        <span>PLAYS</span>
        <span>🕐</span>
      </div>

      {/* Tracks */}
      <div className="space-y-1">
        {allTracks.map((track, i) => (
          <motion.div
            key={track.id}
            className="grid grid-cols-[40px_1fr_1fr_100px_80px] gap-4 p-2 rounded-md hover-card group cursor-pointer items-center"
            {...trackReveal(i)}
          >
            <span className="text-player-muted group-hover:hidden text-center">
              {i + 1}
            </span>
            <span className="hidden group-hover:block text-white text-center">
              ▶
            </span>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-player-hover rounded flex items-center justify-center text-lg">
                🎵
              </div>
              <span className="font-medium">{track.name}</span>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-player-subtle rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-player-accent"
                  initial={{ width: 0 }}
                  animate={{ width: `${track.level}%` }}
                  transition={{ delay: createStaggerDelay(i, 0.3, 0.05), duration: durations.slow }}
                />
              </div>
              <span className="text-sm text-player-muted w-10">{track.level}%</span>
            </div>
            
            <span className="text-sm text-player-muted">{track.plays}</span>
            <span className="text-sm text-player-muted">{track.duration}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default SkillsView
