import { motion } from 'framer-motion'
import { siteConfig, contactInfo, navigation } from '../data/portfolio'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="py-8 md:py-12 border-t border-mag-black/10">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-6 md:gap-8">
          {/* Logo/Brand */}
          <div className="col-span-12 md:col-span-4 lg:col-span-3">
            <motion.a 
              href="#"
              className="text-xl font-display font-bold tracking-tighter inline-block"
              whileHover={{ scale: 1.05 }}
            >
              {siteConfig.name}
            </motion.a>
            <p className="text-sm opacity-50 mt-2">
              {siteConfig.tagline}
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="col-span-6 md:col-span-4 lg:col-span-3">
            <p className="text-sm font-semibold mb-3">Navigation</p>
            <nav className="flex flex-col gap-2">
              {navigation.slice(0, 4).map((item, i) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="text-sm opacity-60 hover:opacity-100 transition-opacity"
                  whileHover={{ x: 5 }}
                >
                  {item.name}
                </motion.a>
              ))}
            </nav>
          </div>
          
          {/* Socials */}
          <div className="col-span-6 md:col-span-4 lg:col-span-3">
            <p className="text-sm font-semibold mb-3">Connect</p>
            <div className="flex flex-col gap-2">
              {contactInfo.socials.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm opacity-60 hover:opacity-100 transition-opacity"
                  whileHover={{ x: 5 }}
                >
                  {social.name}
                </motion.a>
              ))}
            </div>
          </div>
          
          {/* Back to top */}
          <div className="col-span-12 lg:col-span-3 flex lg:justify-end items-start">
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-sm tracking-widest uppercase flex items-center gap-2 group"
              whileHover={{ y: -2 }}
            >
              Back to top
              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                ↑
              </motion.span>
            </motion.button>
          </div>
        </div>
        
        {/* Bottom bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-4 mt-12 pt-8 border-t border-mag-black/10"
        >
          <p className="text-xs opacity-50">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs opacity-50">
            {siteConfig.footerTagline || 'Designed & Built with precision'}
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
