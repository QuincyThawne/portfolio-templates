import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { sidebarItemReveal, createStaggerDelay } from '../utils/motion'

const Sidebar = ({ currentView, setCurrentView }) => {
  const { navigation, identity } = siteConfig
  const { mainLinks, playlists, sidebarLabel, downloadLabel } = navigation

  return (
    <aside className="w-64 bg-black flex flex-col shrink-0">
      {/* Logo */}
      <div className="p-6">
        <motion.h1 
          className="text-2xl font-bold flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span className="text-player-accent">♪</span>
          {identity.title}
        </motion.h1>
      </div>

      {/* Main navigation */}
      <nav className="px-2">
        {mainLinks.map((link, i) => (
          <motion.button
            key={link.id}
            onClick={() => setCurrentView(link.id)}
            className={`sidebar-link w-full ${currentView === link.id ? 'active' : ''}`}
            {...sidebarItemReveal(createStaggerDelay(i, 0.1))}
          >
            <span className="text-xl">{link.icon}</span>
            <span className="font-medium">{link.label}</span>
          </motion.button>
        ))}
      </nav>

      {/* Divider */}
      <div className="mx-6 my-4 border-t border-player-subtle" />

      {/* Playlists */}
      <div className="px-2 flex-1 overflow-y-auto">
        <div className="px-4 mb-2">
          <h3 className="text-xs font-bold text-player-muted uppercase tracking-wider">
            {sidebarLabel}
          </h3>
        </div>
        
        {playlists.map((playlist, i) => (
          <motion.button
            key={playlist.id}
            onClick={() => setCurrentView(playlist.id)}
            className={`sidebar-link w-full text-left ${currentView === playlist.id ? 'active' : ''}`}
            {...sidebarItemReveal(createStaggerDelay(i, 0.2, 0.05))}
          >
            <span className="text-lg">{playlist.icon}</span>
            <span className="text-sm truncate">{playlist.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Download resume */}
      <div className="p-4 border-t border-player-subtle">
        <button className="sidebar-link w-full">
          <span className="text-xl">📥</span>
          <span className="text-sm">{downloadLabel}</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
