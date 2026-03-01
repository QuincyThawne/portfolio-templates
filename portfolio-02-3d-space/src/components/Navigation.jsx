import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Navigation = ({ sections, activeSection, setActiveSection }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden md:block"
      >
        <div className="flex flex-col gap-4">
          {sections.map((section, index) => (
            <motion.button
              key={section.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 1 + index * 0.1 }}
              onClick={() => setActiveSection(section.id)}
              className={`group flex items-center gap-3 transition-all duration-300 ${
                activeSection === section.id ? 'scale-105' : ''
              }`}
            >
              {/* Keyboard shortcut hint */}
              <span className="text-xs text-white/30 font-mono w-4">{index + 1}</span>
              
              {/* Indicator dot */}
              <div
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeSection === section.id 
                    ? 'scale-125' 
                    : 'group-hover:scale-110'
                }`}
                style={{ 
                  backgroundColor: section.color,
                  boxShadow: activeSection === section.id 
                    ? `0 0 15px ${section.color}` 
                    : 'none'
                }}
              />
              
              {/* Label */}
              <span 
                className={`text-sm font-medium transition-all duration-300 ${
                  activeSection === section.id 
                    ? 'text-white opacity-100' 
                    : 'text-white/50 group-hover:text-white/80'
                }`}
              >
                {section.label}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Keyboard hints */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-8 text-white/30 text-xs space-y-1"
        >
          <p>↑↓ Navigate</p>
          <p>ESC Close</p>
        </motion.div>
      </motion.nav>

      {/* Mobile Navigation */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: 1 }}
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="fixed top-4 right-4 z-50 w-12 h-12 glass rounded-full flex items-center justify-center md:hidden"
      >
        <div className="flex flex-col gap-1.5">
          <motion.span 
            animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 6 : 0 }}
            className="w-5 h-0.5 bg-white block"
          />
          <motion.span 
            animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
            className="w-5 h-0.5 bg-white block"
          />
          <motion.span 
            animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -6 : 0 }}
            className="w-5 h-0.5 bg-white block"
          />
        </div>
      </motion.button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-4 z-40 glass rounded-2xl p-4 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {sections.map((section, index) => (
                <motion.button
                  key={section.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => {
                    setActiveSection(section.id)
                    setIsMobileMenuOpen(false)
                  }}
                  className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/10 transition-all"
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: section.color }}
                  />
                  <span className="text-white font-medium">{section.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navigation
