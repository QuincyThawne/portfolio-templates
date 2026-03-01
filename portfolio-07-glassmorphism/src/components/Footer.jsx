import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { siteConfig } from '../data/portfolio.config'
import { MagneticButton, GradientText } from './ui'
import { easings } from '../utils/motion'

const Footer = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const { branding, socials } = siteConfig

  return (
    <footer className="py-12 px-6 border-t border-white/10" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Top section */}
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ease: easings.elegant }}
        >
          {/* Logo */}
          <MagneticButton strength={0.2}>
            <motion.a
              href="#"
              className="text-3xl font-bold"
              whileHover={{ scale: 1.05 }}
            >
              <GradientText>{branding.logo}</GradientText>
            </motion.a>
          </MagneticButton>

          {/* Social links */}
          <div className="flex gap-4">
            {socials.map((social, i) => (
              <MagneticButton key={social.name} strength={0.3}>
                <motion.a
                  href={social.url}
                  className="w-10 h-10 glass rounded-lg flex items-center justify-center text-lg
                           hover:bg-white/10 transition-colors"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.1 + i * 0.05, ease: easings.elegant }}
                  whileHover={{ scale: 1.1, y: -3 }}
                  title={social.name}
                >
                  {social.icon}
                </motion.a>
              </MagneticButton>
            ))}
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div 
          className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8, ease: easings.elegant }}
        />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.p 
            className="text-white/50 text-sm"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            {branding.copyright}
          </motion.p>

          <motion.div
            className="flex gap-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            {branding.footerLinks.map((link, i) => (
              <MagneticButton key={link.label} strength={0.15}>
                <motion.a 
                  href={link.href} 
                  className="text-white/50 hover:text-white text-sm transition-colors"
                  whileHover={{ y: -2 }}
                >
                  {link.label}
                </motion.a>
              </MagneticButton>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
