import { motion } from 'framer-motion'
import { useState } from 'react'
import { siteConfig } from '../data/portfolio.config'
import { headerReveal } from '../utils/motion'

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const { branding, navigation, socials } = siteConfig

  return (
    <motion.header 
      className="h-20 px-6 flex items-center justify-between border-b border-graph-border"
      {...headerReveal}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-graph-accent to-graph-purple flex items-center justify-center">
          <span className="text-xl">🕸️</span>
        </div>
        <div>
          <h1 className="font-semibold text-lg text-graph-text">{branding.siteName}</h1>
          <p className="text-xs text-graph-muted">{branding.siteTagline}</p>
        </div>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <input
            type="text"
            placeholder="Search nodes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-graph-surface border border-graph-border rounded-lg px-4 py-2 pl-10 text-sm focus:border-graph-accent focus:outline-none transition-colors"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-graph-muted">🔍</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-4">
        <nav className="flex items-center gap-2">
          {navigation.map((item) => (
            <button
              key={item.label}
              className="px-3 py-1.5 rounded-lg text-sm text-graph-muted hover:text-graph-text hover:bg-graph-surface transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="w-px h-6 bg-graph-border" />

        {socials.map((social) => (
          <a 
            key={social.label}
            href={social.href} 
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-graph-surface transition-colors"
            title={social.label}
          >
            {social.icon}
          </a>
        ))}
      </div>
    </motion.header>
  )
}

export default Header
