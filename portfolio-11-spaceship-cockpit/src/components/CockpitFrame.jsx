import { motion } from 'framer-motion'

const CockpitFrame = ({ children }) => {
  return (
    <motion.div 
      className="min-h-screen p-4 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* HUD Corners */}
      <div className="hud-corner top-left" style={{ top: '1rem', left: '1rem' }} />
      <div className="hud-corner top-right" style={{ top: '1rem', right: '1rem' }} />
      <div className="hud-corner bottom-left" style={{ bottom: '1rem', left: '1rem' }} />
      <div className="hud-corner bottom-right" style={{ bottom: '1rem', right: '1rem' }} />

      {/* Main Frame */}
      <div className="panel h-[calc(100vh-2rem)] grid-lines">
        <div className="scan-line" />
        {children}
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-6 left-6 text-xs font-mono text-ship-muted">
        SYS://PORTFOLIO.v2.4
      </div>
      <div className="absolute top-6 right-6 text-xs font-mono text-ship-glow">
        ● ONLINE
      </div>
    </motion.div>
  )
}

export default CockpitFrame
