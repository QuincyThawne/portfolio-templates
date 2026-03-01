import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { panelRevealLeft, itemReveal, hoverSlide } from '../utils/motion'

const LeftPanel = ({ activeView, setActiveView }) => {
  const { navigation, quickStats } = siteConfig

  return (
    <motion.div 
      className="w-56 panel p-4 flex flex-col"
      {...panelRevealLeft(0.3)}
    >
      <h2 className="font-mono text-xs text-ship-muted mb-4 uppercase tracking-wider">
        Navigation Console
      </h2>

      <nav className="flex-1 space-y-2">
        {navigation.map((item, i) => (
          <motion.button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`w-full text-left px-4 py-3 rounded flex items-center gap-3 transition-all ${
              activeView === item.id
                ? 'bg-ship-glow/10 border border-ship-glow text-ship-glow'
                : 'hover:bg-ship-accent text-ship-text border border-transparent'
            }`}
            {...itemReveal(i, 0.4)}
            {...hoverSlide}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-mono text-sm uppercase">{item.label}</span>
            {activeView === item.id && (
              <motion.div 
                className="ml-auto w-2 h-2 rounded-full bg-ship-glow"
                layoutId="activeIndicator"
              />
            )}
          </motion.button>
        ))}
      </nav>

      {/* Quick Stats */}
      <div className="mt-4 pt-4 border-t border-ship-border">
        <h3 className="font-mono text-xs text-ship-muted mb-3">Quick Stats</h3>
        
        <div className="space-y-3">
          {quickStats.map((stat) => (
            <div key={stat.label}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-ship-muted">{stat.label}</span>
                <span className="text-ship-glow">{stat.value}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${stat.percent}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default LeftPanel
