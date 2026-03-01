import { motion } from 'framer-motion'
import { contactInfo, contactConfig, animationConfig } from '../data/portfolio'

// Magnetic link component
const MagneticLink = ({ children, href, className }) => {
  return (
    <motion.a
      href={href}
      className={`relative group ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
      <motion.span
        className="absolute left-0 bottom-0 w-0 h-px bg-mag-white group-hover:w-full transition-all duration-300"
      />
    </motion.a>
  )
}

const ContactSection = () => {
  // Split headline into lines for animation
  const headlineLines = contactConfig.headline.split('\n')
  
  return (
    <section id="contact" className="py-24 md:py-32 lg:py-48 bg-mag-black text-mag-white">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-6 md:gap-8">
          <div className="col-span-12 md:col-span-4 lg:col-span-3">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="editorial-number text-6xl md:text-8xl text-mag-white/30"
            >
              {contactConfig.sectionNumber}
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sm tracking-widest uppercase mt-4"
            >
              {contactConfig.sectionTitle}
            </motion.h2>
          </div>

          <div className="col-span-12 md:col-span-8 lg:col-span-9">
            <motion.h3
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl lg:text-huge font-display font-semibold leading-tight mb-6 md:mb-8"
            >
              {headlineLines.map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="block"
                >
                  {line.includes('*') ? (
                    <span className="italic">{line.replace(/\*/g, '')}</span>
                  ) : line}
                </motion.span>
              ))}
            </motion.h3>

            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: animationConfig.ease.sharp }}
              className="h-px bg-mag-white/20 w-full mb-6 md:mb-8 origin-left" 
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <p className="text-sm opacity-50 mb-2">Get in touch</p>
                <MagneticLink 
                  href={`mailto:${contactInfo.email}`}
                  className="text-xl md:text-2xl lg:text-3xl font-display inline-block"
                >
                  {contactInfo.email}
                </MagneticLink>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <p className="text-sm opacity-50 mb-2">Follow along</p>
                <div className="flex flex-wrap gap-4 md:gap-6">
                  {contactInfo.socials.map((social, i) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                      whileHover={{ y: -2 }}
                      className="text-sm tracking-widest uppercase relative group"
                    >
                      {social.name}
                      <span className="absolute left-0 bottom-0 w-0 h-px bg-mag-white group-hover:w-full transition-all duration-300" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>
            
            {/* Optional: Location info */}
            {contactInfo.location && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-mag-white/10"
              >
                <p className="text-sm opacity-50 mb-2">Currently based in</p>
                <p className="text-lg font-display">
                  {contactInfo.location}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
