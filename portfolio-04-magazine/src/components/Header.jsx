import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig, navigation, personalInfo } from '../data/portfolio'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [time, setTime] = useState(new Date())
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }

    const timeInterval = setInterval(() => {
      setTime(new Date())
    }, 1000)

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearInterval(timeInterval)
    }
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-mag-white/90 backdrop-blur-md' : ''
      }`}
    >
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20 border-b border-mag-black/10">
          {/* Logo */}
          <motion.div 
            className="font-display text-2xl font-bold tracking-tight cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {siteConfig.logoText}
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-12">
            {navigation.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="text-sm tracking-widest uppercase hover-underline"
              >
                {item.label}
              </motion.a>
            ))}
          </nav>

          {/* Right side - Time & Mobile Menu */}
          <div className="flex items-center gap-6">
            <div className="font-mono text-sm tracking-wider hidden sm:block">
              {time.toLocaleTimeString('en-US', { 
                hour12: false, 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
              <span className="ml-2 opacity-50">{personalInfo.location.timezone}</span>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileTap={{ scale: 0.9 }}
            >
              <motion.span
                animate={{ 
                  rotate: mobileMenuOpen ? 45 : 0,
                  y: mobileMenuOpen ? 6 : 0
                }}
                className="w-6 h-0.5 bg-mag-black block"
              />
              <motion.span
                animate={{ opacity: mobileMenuOpen ? 0 : 1 }}
                className="w-6 h-0.5 bg-mag-black block"
              />
              <motion.span
                animate={{ 
                  rotate: mobileMenuOpen ? -45 : 0,
                  y: mobileMenuOpen ? -6 : 0
                }}
                className="w-6 h-0.5 bg-mag-black block"
              />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-mag-white border-b border-mag-black/10 overflow-hidden"
          >
            <div className="px-6 py-8 space-y-6">
              {navigation.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-2xl font-display"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Header
