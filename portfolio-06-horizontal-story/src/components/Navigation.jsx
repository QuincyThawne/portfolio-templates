import { motion } from 'framer-motion'

const Navigation = ({ panels, currentPanel, onNavigate, branding }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-6">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <motion.div 
          className="font-display text-2xl font-bold"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-story-accent">{branding?.logo?.accent || 'CHRON'}</span>
          {branding?.logo?.base || 'ICLE'}
        </motion.div>

        {/* Panel Navigation */}
        <motion.div 
          className="hidden md:flex items-center gap-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          {panels.map((panel, index) => (
            <motion.button
              key={panel.id}
              onClick={() => onNavigate(index)}
              className={`text-sm font-medium transition-all duration-300 relative ${
                currentPanel === index 
                  ? 'text-story-accent' 
                  : 'text-story-muted hover:text-story-light'
              }`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {panel.title}
              {currentPanel === index && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-story-accent"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Chapter indicator */}
        <motion.div
          className="text-sm text-story-muted"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <motion.span 
            className="text-story-accent font-bold"
            key={currentPanel}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          >
            {(currentPanel + 1).toString().padStart(2, '0')}
          </motion.span>
          <span> / {panels.length.toString().padStart(2, '0')}</span>
        </motion.div>
      </div>
    </nav>
  )
}

export default Navigation
