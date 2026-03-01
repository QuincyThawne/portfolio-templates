import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { siteConfig, personalInfo, heroConfig, animationConfig } from '../data/portfolio'

// Magnetic button component for enhanced interactivity
const MagneticButton = ({ children, className, href, ...props }) => {
  const buttonRef = useRef(null)
  
  const handleMouseMove = (e) => {
    if (!buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    buttonRef.current.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`
  }
  
  const handleMouseLeave = () => {
    if (buttonRef.current) {
      buttonRef.current.style.transform = 'translate(0, 0)'
    }
  }
  
  return (
    <a
      ref={buttonRef}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block transition-transform duration-200 ${className}`}
      {...props}
    >
      {children}
    </a>
  )
}

// Animated character component for text reveal
const AnimatedCharacter = ({ char, delay }) => (
  <motion.span
    initial={{ y: '100%', opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ 
      duration: 0.8, 
      delay, 
      ease: animationConfig.ease.smooth 
    }}
    className="inline-block"
  >
    {char === ' ' ? '\u00A0' : char}
  </motion.span>
)

const HeroSection = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9])

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background number */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.2 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-display font-bold text-mag-black/[0.03] select-none pointer-events-none"
      >
        {heroConfig.backgroundNumber}
      </motion.div>

      <motion.div 
        style={{ y, opacity, scale }}
        className="relative z-10 max-w-[1800px] mx-auto px-6 md:px-12 w-full"
      >
        <div className="grid grid-cols-12 gap-4">
          {/* Left column */}
          <div className="col-span-12 lg:col-span-7">
            {/* Issue number */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="font-mono text-sm tracking-widest mb-8"
            >
              ISSUE N° {siteConfig.issueNumber} — {siteConfig.issueTitle}
            </motion.p>

            {/* Main headline - Line 1 */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 1, ease: animationConfig.ease.smooth }}
                className="text-giant font-display font-semibold tracking-tight"
              >
                {heroConfig.headline.line1}
              </motion.h1>
            </div>
            
            {/* Main headline - Line 2 */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 1.1, ease: animationConfig.ease.smooth }}
                className={`text-giant font-display font-semibold tracking-tight ${
                  heroConfig.headline.line2Italic ? 'italic' : ''
                }`}
              >
                {heroConfig.headline.line2}
              </motion.h1>
            </div>
          </div>

          {/* Right column */}
          <div className="col-span-12 lg:col-span-5 flex flex-col justify-end lg:pl-12 mt-12 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}
            >
              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.6, duration: 0.8, ease: animationConfig.ease.sharp }}
                className="h-px bg-mag-black/20 mb-8 origin-left"
              />
              <p className="text-lg leading-relaxed mb-8 max-w-md">
                {personalInfo.description} Based in {personalInfo.location.city}.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
                <MagneticButton
                  href="#work"
                  className="inline-flex items-center gap-2 text-sm tracking-widest uppercase hover-underline group"
                >
                  Explore Work
                  <motion.span 
                    className="text-xl inline-block"
                    whileHover={{ x: 5 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    →
                  </motion.span>
                </MagneticButton>
                <motion.span 
                  className="text-sm opacity-50"
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Scroll to discover
                </motion.span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Bottom info bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-0 left-0 right-0 border-t border-mag-black/10"
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-3 py-4 text-xs sm:text-sm">
            <div>
              <span className="opacity-50">Location</span>
              <br />
              <span className="font-medium">{personalInfo.location.city}, {personalInfo.location.state}</span>
            </div>
            <div className="text-center">
              <span className="opacity-50">Availability</span>
              <br />
              <span className="font-medium flex items-center justify-center gap-2">
                {personalInfo.availability.status === 'available' && (
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-2 h-2 bg-green-500 rounded-full inline-block"
                  />
                )}
                {personalInfo.availability.message}
              </span>
            </div>
            <div className="text-right">
              <span className="opacity-50">Year</span>
              <br />
              <span className="font-medium">{siteConfig.year}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default HeroSection
