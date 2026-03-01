import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { windowConfigs, desktopConfig, socialLinks } from '../data/portfolio'

const Taskbar = ({ onStartClick, startMenuOpen, openWindows, activeWindow, onWindowClick }) => {
  const [time, setTime] = useState(new Date())
  const [showTrayMenu, setShowTrayMenu] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
  }

  return (
    <div className="taskbar h-8 flex items-center px-1 gap-1">
      {/* Start button */}
      <motion.button 
        className={`start-button h-6 ${startMenuOpen ? 'shadow-os-sunken' : ''}`}
        onClick={onStartClick}
        whileHover={{ brightness: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="text-lg">🪟</span>
        <span className="hidden sm:inline">Start</span>
      </motion.button>

      {/* Quick launch */}
      <div className="h-6 flex items-center gap-0.5 px-1 border-l border-r border-os-gray">
        {socialLinks.slice(0, 3).map((link) => (
          <motion.a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-6 h-6 flex items-center justify-center hover:bg-white/20 rounded"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title={link.name}
          >
            <span className="text-sm">{link.icon}</span>
          </motion.a>
        ))}
      </div>

      {/* Open windows */}
      <div className="flex-1 flex gap-1 overflow-hidden px-1">
        <AnimatePresence mode="popLayout">
          {openWindows.map(windowId => {
            const config = windowConfigs[windowId] || { title: windowId, icon: '📄' }
            return (
              <motion.button
                key={windowId}
                layout
                initial={{ opacity: 0, scale: 0.8, width: 0 }}
                animate={{ opacity: 1, scale: 1, width: 'auto' }}
                exit={{ opacity: 0, scale: 0.8, width: 0 }}
                onClick={() => onWindowClick(windowId)}
                className={`h-6 px-2 flex items-center gap-1 min-w-[100px] max-w-[150px] truncate ${
                  activeWindow === windowId
                    ? 'shadow-os-sunken bg-os-silver'
                    : 'shadow-os-raised'
                }`}
                style={{ background: '#c0c0c0' }}
                whileHover={{ brightness: 1.05 }}
              >
                <span className="text-sm">{config.icon}</span>
                <span className="truncate text-xs">{config.title}</span>
              </motion.button>
            )
          })}
        </AnimatePresence>
      </div>

      {/* System tray */}
      <div className="sunken h-6 flex items-center px-2 gap-2 relative">
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="text-sm cursor-pointer"
          onClick={() => setShowTrayMenu(!showTrayMenu)}
        >
          🔊
        </motion.button>
        <span className="text-sm">📶</span>
        <span className="text-xs font-mono">{formatTime(time)}</span>

        {/* Tray popup */}
        <AnimatePresence>
          {showTrayMenu && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-full right-0 mb-1 window p-2 min-w-[120px]"
            >
              <p className="text-xs font-bold mb-2">{desktopConfig.osName}</p>
              <div className="space-y-1">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs hover:bg-os-navy hover:text-white px-1 py-0.5"
                  >
                    <span>{link.icon}</span>
                    <span>{link.name}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Taskbar
