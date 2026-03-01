import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { legendReveal } from '../utils/motion'

const Legend = () => {
  const { legend, controlsHint } = siteConfig

  return (
    <motion.div 
      className="absolute bottom-6 left-6 info-panel p-4"
      {...legendReveal(0.5)}
    >
      <h3 className="text-xs font-medium text-graph-muted mb-3 uppercase tracking-wider">
        Legend
      </h3>
      <div className="space-y-2">
        {legend.map((item) => (
          <div key={item.type} className="flex items-center gap-2">
            <div 
              className="w-4 h-4 rounded-full"
              style={{ 
                background: `linear-gradient(135deg, ${item.color}60, ${item.color}30)`,
                border: `2px solid ${item.color}`,
              }}
            />
            <span className="text-sm text-graph-muted">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Controls hint */}
      <div className="mt-4 pt-4 border-t border-graph-border">
        <p className="text-xs text-graph-muted">
          {controlsHint}
        </p>
      </div>
    </motion.div>
  )
}

export default Legend
