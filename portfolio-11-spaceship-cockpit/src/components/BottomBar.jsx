import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { panelRevealBottom } from '../utils/motion'

const BottomBar = () => {
  const { bottomBar } = siteConfig
  const { controls, coordinates, socialLinks } = bottomBar

  return (
    <motion.div 
      className="flex justify-between items-center px-6 py-3 border-t border-ship-border"
      {...panelRevealBottom(0.6)}
    >
      {/* Left - Controls */}
      <div className="flex items-center gap-3">
        {controls.map((ctrl) => (
          <button
            key={ctrl.label}
            className={`cockpit-button ${ctrl.active ? 'border-ship-glow' : ''}`}
          >
            {ctrl.label}
          </button>
        ))}
      </div>

      {/* Center - Status */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-ship-muted">POWER:</span>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i}
                className={`w-3 h-5 rounded-sm ${
                  i < 4 ? 'bg-ship-success' : 'bg-ship-border'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="text-ship-muted">|</div>

        <div className="font-mono text-xs">
          <span className="text-ship-muted">LAT:</span>
          <span className="text-ship-glow ml-1">{coordinates.lat}</span>
          <span className="text-ship-muted ml-4">LON:</span>
          <span className="text-ship-glow ml-1">{coordinates.lon}</span>
        </div>
      </div>

      {/* Right - Actions */}
      <div className="flex items-center gap-4">
        {socialLinks.map((link) => (
          <a 
            key={link.label}
            href={link.href} 
            target="_blank" 
            rel="noopener noreferrer"
            className="cockpit-button flex items-center gap-2"
          >
            <span>{link.icon}</span> {link.label}
          </a>
        ))}
        <button className="cockpit-button bg-gradient-to-r from-ship-glow/20 to-ship-glowAlt/20 border-ship-glow">
          📧 CONTACT
        </button>
      </div>
    </motion.div>
  )
}

export default BottomBar
