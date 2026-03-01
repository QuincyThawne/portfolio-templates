import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { siteConfig } from '../data/portfolio.config'
import { ActionText } from './ui'
import { easings, getColorValue } from '../utils/motion'

const Footer = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const { branding, socials } = siteConfig

  return (
    <footer className="border-t-4 border-comic-black bg-comic-black" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Logo */}
          <motion.a
            href="#"
            className="font-comic text-2xl text-comic-yellow action-text"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            whileHover={{ scale: 1.1, rotate: -5 }}
            transition={{ ease: easings.snap }}
          >
            {branding.logo}
          </motion.a>

          {/* Links */}
          <div className="flex gap-6 font-comic">
            {branding.footerLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="text-white hover:text-comic-yellow transition-colors flex items-center gap-1"
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.05 }}
                whileHover={{ scale: 1.1 }}
              >
                <span>{link.icon}</span>
                <span>{link.label}</span>
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <motion.p 
            className="font-body text-sm text-white/70"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            {branding.copyright}
          </motion.p>
        </div>

        {/* Bottom decoration */}
        <motion.div 
          className="mt-6 pt-4 border-t border-white/20 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
        >
          <p className="font-comic text-comic-red">
            {branding.tagline}
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
