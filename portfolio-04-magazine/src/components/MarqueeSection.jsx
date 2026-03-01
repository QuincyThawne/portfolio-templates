import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { marqueeConfig } from '../data/portfolio'

const MarqueeSection = ({ reverse = false, variant = 'default' }) => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  
  // Parallax effect - marquee speeds up/slows down based on scroll
  const x = useTransform(
    scrollYProgress, 
    [0, 1], 
    reverse ? ['-10%', '10%'] : ['10%', '-10%']
  )
  
  const words = marqueeConfig.words
  const speed = marqueeConfig.speed || 'normal'
  
  // Determine animation class based on speed
  const animationClass = reverse 
    ? `animate-marquee-reverse${speed === 'slow' ? '-slow' : ''}` 
    : `animate-marquee${speed === 'slow' ? '-slow' : ''}`
  
  // Style variants
  const variants = {
    default: 'bg-transparent text-mag-black border-mag-black/10',
    inverted: 'bg-mag-black text-mag-white border-mag-white/10',
    accent: 'bg-gradient-to-r from-mag-black to-mag-black/80 text-mag-white border-transparent',
  }
  
  return (
    <section 
      ref={containerRef}
      className={`py-6 md:py-8 border-y overflow-hidden ${variants[variant] || variants.default}`}
    >
      <motion.div 
        style={{ x }}
        className={`flex ${animationClass}`}
      >
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex shrink-0">
            {words.map((word, j) => (
              <motion.span
                key={j}
                className="text-4xl md:text-6xl lg:text-huge font-display font-semibold px-4 md:px-6 whitespace-nowrap"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
              >
                {word}
              </motion.span>
            ))}
          </div>
        ))}
      </motion.div>
    </section>
  )
}

export default MarqueeSection
