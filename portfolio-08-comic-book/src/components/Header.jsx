import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { siteConfig } from '../data/portfolio.config'
import { ComicButton, ActionText } from './ui'
import { easings, getColorValue } from '../utils/motion'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { branding, navigation } = siteConfig

  return (
    <header className="sticky top-0 z-50 bg-comic-yellow border-b-4 border-comic-black">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <motion.a 
            href="#"
            className="font-comic text-3xl text-comic-red action-text"
            whileHover={{ scale: 1.1, rotate: -3 }}
            transition={{ ease: easings.snap }}
          >
            {branding.logo}
          </motion.a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.items.map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-comic text-xl hover:text-comic-red transition-colors"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i + 0.2, ease: easings.smooth }}
                whileHover={{ scale: 1.1 }}
              >
                {item}
              </motion.a>
            ))}
            
            <ComicButton
              href={navigation.cta.href}
              color={getColorValue(navigation.cta.color)}
              className="text-white"
            >
              {navigation.cta.text}
            </ComicButton>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden comic-button p-2 bg-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            <motion.div 
              className="w-6 h-0.5 bg-black mb-1.5"
              animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
            />
            <motion.div 
              className="w-6 h-0.5 bg-black mb-1.5"
              animate={{ opacity: isOpen ? 0 : 1 }}
            />
            <motion.div 
              className="w-6 h-0.5 bg-black"
              animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
            />
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.nav
              className="md:hidden mt-4 comic-panel p-4 bg-white"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ ease: easings.snap }}
            >
              {navigation.items.map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block font-comic text-xl py-2 hover:text-comic-red"
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {item}
                </motion.a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}

export default Header
