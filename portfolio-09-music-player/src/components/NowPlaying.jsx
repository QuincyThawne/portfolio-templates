import { motion } from 'framer-motion'
import { useState } from 'react'
import { siteConfig } from '../data/portfolio.config'
import { playButtonHover } from '../utils/motion'

const NowPlaying = ({ track, setTrack }) => {
  const [volume, setVolume] = useState(70)
  const { nowPlaying, identity } = siteConfig

  const togglePlay = () => {
    setTrack({ ...track, isPlaying: !track.isPlaying })
  }

  return (
    <footer className="h-24 bg-player-card border-t border-player-subtle px-4 flex items-center justify-between">
      {/* Track info */}
      <div className="flex items-center gap-4 w-64">
        {/* Album art */}
        <motion.div 
          className="w-14 h-14 bg-gradient-to-br from-player-accent to-emerald-700 rounded album-shadow flex items-center justify-center text-2xl"
          animate={{ rotate: track.isPlaying ? 360 : 0 }}
          transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
        >
          💿
        </motion.div>
        
        <div className="min-w-0">
          <h4 className="text-sm font-medium truncate hover:underline cursor-pointer">
            {track.title}
          </h4>
          <p className="text-xs text-player-muted truncate hover:underline cursor-pointer">
            {track.artist || identity.name}
          </p>
        </div>

        {/* Like button */}
        <button className="text-player-muted hover:text-white">
          ♡
        </button>
      </div>

      {/* Player controls */}
      <div className="flex flex-col items-center gap-2 flex-1 max-w-xl">
        {/* Controls */}
        <div className="flex items-center gap-6">
          <button className="text-player-muted hover:text-white text-sm">
            🔀
          </button>
          <button className="text-player-muted hover:text-white">
            ⏮
          </button>
          <motion.button
            onClick={togglePlay}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black"
            {...playButtonHover}
          >
            {track.isPlaying ? '⏸' : '▶'}
          </motion.button>
          <button className="text-player-muted hover:text-white">
            ⏭
          </button>
          <button className="text-player-muted hover:text-white text-sm">
            🔁
          </button>
        </div>

        {/* Progress bar */}
        <div className="w-full flex items-center gap-2">
          <span className="text-xs text-player-muted w-10 text-right">
            {Math.floor(track.progress * 0.037)}:{String(Math.floor((track.progress * 0.037 % 1) * 60)).padStart(2, '0')}
          </span>
          <div className="flex-1 progress-track">
            <div className="progress-fill" style={{ width: `${track.progress}%` }}>
              <div className="progress-thumb" />
            </div>
          </div>
          <span className="text-xs text-player-muted w-10">{track.duration}</span>
        </div>
      </div>

      {/* Volume and extras */}
      <div className="flex items-center gap-4 w-64 justify-end">
        {/* Visualizer */}
        <div className="playing-icon">
          {track.isPlaying && (
            <>
              <span style={{ animationDelay: '0s' }} />
              <span style={{ animationDelay: '0.1s' }} />
              <span style={{ animationDelay: '0.2s' }} />
            </>
          )}
        </div>

        <button className="text-player-muted hover:text-white text-sm">
          🔊
        </button>
        
        {/* Volume slider */}
        <div className="w-24 progress-track">
          <div className="progress-fill" style={{ width: `${volume}%` }}>
            <div className="progress-thumb" />
          </div>
        </div>

        <button className="text-player-muted hover:text-white text-sm">
          ⤢
        </button>
      </div>
    </footer>
  )
}

export default NowPlaying
