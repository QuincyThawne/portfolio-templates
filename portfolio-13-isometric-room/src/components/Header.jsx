import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { headerReveal } from '../utils/motion'

const Header = () => {
  const { branding, navigation, cta } = siteConfig

  return (
    <motion.header 
      className="header-overlay sticky top-0 z-50 py-6"
      {...headerReveal}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-room-accent to-room-highlight flex items-center justify-center">
            🏠
          </div>
          <div>
            <h1 className="font-semibold">{branding.siteName}</h1>
            <p className="text-xs text-room-gray">{branding.siteTagline}</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navigation.map((item) => (
            <a 
              key={item.label}
              href={item.href}
              className="text-sm text-room-gray hover:text-room-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a 
          href={cta.href}
          className="px-4 py-2 rounded-lg bg-room-accent text-white text-sm font-medium hover:opacity-90 transition-opacity"
        >
          {cta.label}
        </a>
      </div>
    </motion.header>
  )
}

export default Header
