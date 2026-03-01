import { motion } from 'framer-motion'
import { siteConfig } from '../../data/portfolio.config'
import { cardReveal, trackReveal, headerScale, cardHover, playButtonHover, createStaggerDelay } from '../../utils/motion'

const HomeView = ({ setCurrentTrack }) => {
  const { home, identity, branding } = siteConfig
  const { featuredPlaylists, recentTracks, headerEmoji, stats } = home

  return (
    <div>
      {/* Header */}
      <div className="flex items-end gap-6 mb-8">
        <motion.div 
          className="w-48 h-48 bg-gradient-to-br from-player-accent to-emerald-700 rounded-lg album-shadow flex items-center justify-center text-7xl"
          {...headerScale}
        >
          {headerEmoji}
        </motion.div>
        <div>
          <p className="text-xs font-bold uppercase">{branding.tagline}</p>
          <h1 className="text-6xl font-bold mt-2 mb-4">{identity.name}</h1>
          <p className="text-player-muted">
            {identity.role} • {stats}
          </p>
        </div>
      </div>

      {/* Play button */}
      <div className="flex items-center gap-6 mb-8">
        <motion.button 
          className="w-14 h-14 bg-player-accent rounded-full flex items-center justify-center text-black text-xl shadow-lg"
          {...playButtonHover}
        >
          ▶
        </motion.button>
        <button className="text-player-muted hover:text-white">
          ♡
        </button>
        <button className="text-player-muted hover:text-white">
          •••
        </button>
      </div>

      {/* Featured Playlists */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">Featured Playlists</h2>
        <div className="playlist-grid">
          {featuredPlaylists.map((playlist, i) => (
            <motion.div
              key={playlist.id}
              className="p-4 rounded-lg bg-player-card hover-card cursor-pointer group"
              {...cardReveal(createStaggerDelay(i, 0.1))}
              {...cardHover}
            >
              <div className={`aspect-square rounded-md mb-4 bg-gradient-to-br ${playlist.gradient} flex items-center justify-center text-5xl shadow-lg relative`}>
                {playlist.emoji}
                
                {/* Play button overlay */}
                <motion.button
                  className="absolute bottom-2 right-2 w-12 h-12 bg-player-accent rounded-full flex items-center justify-center text-black shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all"
                  whileHover={{ scale: 1.05 }}
                >
                  ▶
                </motion.button>
              </div>
              <h3 className="font-bold truncate">{playlist.title}</h3>
              <p className="text-sm text-player-muted truncate">{playlist.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Popular Tracks */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Popular Tracks</h2>
        <div className="space-y-2">
          {recentTracks.map((track, i) => (
            <motion.div
              key={track.id}
              className="flex items-center gap-4 p-2 rounded-md hover-card group cursor-pointer"
              {...trackReveal(i + 6)}
              onClick={() => setCurrentTrack({
                title: track.title,
                artist: identity.name,
                album: 'Skills Collection',
                duration: track.duration,
                progress: 0,
                isPlaying: true,
              })}
            >
              <span className="w-6 text-center text-player-muted group-hover:hidden">
                {i + 1}
              </span>
              <span className="w-6 text-center hidden group-hover:block text-white">
                ▶
              </span>
              
              <div className="w-10 h-10 bg-player-hover rounded flex items-center justify-center">
                🎵
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium truncate">{track.title}</h4>
                <p className="text-sm text-player-muted truncate">{identity.name}</p>
              </div>
              
              <span className="text-sm text-player-muted">{track.plays}</span>
              <span className="text-sm text-player-muted">{track.duration}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomeView
