import { motion } from 'framer-motion'
import { siteConfig } from '../../data/portfolio.config'
import { panelRevealLeft, panelRevealRight, panelRevealBottom, itemRevealY } from '../../utils/motion'

const AboutView = () => {
  const { about } = siteConfig
  const { bio, vitalStats, timeline } = about

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-mono font-bold text-glow">PILOT PROFILE</h2>

      <div className="grid grid-cols-2 gap-6">
        {/* Bio Panel */}
        <motion.div 
          className="panel p-6"
          {...panelRevealLeft()}
        >
          <h3 className="font-mono text-sm text-ship-glow mb-4 flex items-center gap-2">
            <span>📋</span> BIOGRAPHY
          </h3>
          <div className="space-y-4 text-ship-text">
            {bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </motion.div>

        {/* Stats Panel */}
        <motion.div 
          className="panel p-6"
          {...panelRevealRight(0.1)}
        >
          <h3 className="font-mono text-sm text-ship-glow mb-4 flex items-center gap-2">
            <span>📊</span> VITAL STATS
          </h3>
          <div className="space-y-4">
            {vitalStats.map((item) => (
              <div key={item.label} className="flex justify-between border-b border-ship-border pb-2">
                <span className="text-ship-muted font-mono text-sm">{item.label}</span>
                <span className="text-ship-text">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Timeline */}
      <motion.div 
        className="panel p-6"
        {...panelRevealBottom(0.2)}
      >
        <h3 className="font-mono text-sm text-ship-glow mb-4 flex items-center gap-2">
          <span>📅</span> CAREER TIMELINE
        </h3>
        <div className="flex justify-between items-center">
          {timeline.map((item, i) => (
            <motion.div 
              key={item.year}
              className="text-center"
              {...itemRevealY(i, 0.3)}
            >
              <div className="w-4 h-4 rounded-full bg-ship-glow mx-auto mb-2 shadow-glow" />
              <div className="font-mono text-ship-glow font-bold">{item.year}</div>
              <div className="text-xs text-ship-muted">{item.event}</div>
            </motion.div>
          ))}
        </div>
        <div className="h-0.5 bg-gradient-to-r from-ship-glow to-ship-glowAlt mt-[-30px] mb-6 mx-6" />
      </motion.div>
    </div>
  )
}

export default AboutView
