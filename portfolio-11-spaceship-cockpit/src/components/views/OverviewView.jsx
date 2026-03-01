import { motion } from 'framer-motion'
import { siteConfig } from '../../data/portfolio.config'
import { hexagonReveal, itemRevealY, itemReveal } from '../../utils/motion'

const OverviewView = () => {
  const { identity, overview } = siteConfig
  const { headerEmoji, stats, activityLog } = overview

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="flex items-center gap-8">
        <motion.div 
          className="w-32 h-32 hexagon bg-gradient-to-br from-ship-glow to-ship-glowAlt flex items-center justify-center text-5xl"
          {...hexagonReveal(0.2)}
        >
          {headerEmoji}
        </motion.div>

        <div className="flex-1">
          <h1 className="text-4xl font-bold font-mono text-glow mb-2">
            {identity.name.toUpperCase()}
          </h1>
          <p className="text-xl text-ship-text mb-4">
            {identity.role}
          </p>
          <p className="text-ship-muted max-w-xl">
            {identity.bio}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="panel p-4 text-center"
            {...itemRevealY(i, 0.3)}
          >
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className="font-mono text-2xl font-bold text-ship-glow">{stat.value}</div>
            <div className="text-xs text-ship-muted uppercase">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="panel p-4">
        <h2 className="font-mono text-sm text-ship-muted mb-4 flex items-center gap-2">
          <span className="led active" />
          RECENT ACTIVITY LOG
        </h2>
        <div className="space-y-3">
          {activityLog.map((log, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-4 text-sm"
              {...itemReveal(i, 0.5)}
            >
              <span className="font-mono text-xs text-ship-muted w-24">{log.time}</span>
              <div className={`led ${log.type === 'success' ? 'active' : ''}`} />
              <span className="text-ship-text">{log.action}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default OverviewView
