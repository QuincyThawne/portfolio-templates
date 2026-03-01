import { motion, useInView } from 'framer-motion'
import { useRef, useMemo } from 'react'
import { siteConfig } from '../../data/portfolio.config'
import { GradientText } from '../AnimatedText'
import { fadeSlide, transitions } from '../../utils/motion'

const IntroPanel = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const { intro, chapters } = siteConfig

  // Pre-generate particle positions for consistent rendering
  const particles = useMemo(() => 
    [...Array(intro.particleCount)].map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 3 + Math.random() * 2,
      delay: Math.random() * 2,
    })), [intro.particleCount]
  )

  return (
    <div ref={ref} className="w-full h-full flex items-center justify-center relative">
      {/* Background chapter number */}
      <div className="chapter-number left-10 top-10">{chapters[0].number}</div>

      {/* Decorative elements with parallax */}
      <motion.div
        className="absolute left-20 top-1/4 w-32 h-32 border border-story-accent/20 rounded-full"
        initial={{ scale: 0, opacity: 0, rotate: -180 }}
        animate={isInView ? { scale: 1, opacity: 1, rotate: 0 } : {}}
        transition={{ delay: 0.5, duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
      />
      
      <motion.div
        className="absolute right-1/4 bottom-1/4 w-48 h-48 border border-story-accent/10"
        initial={{ rotate: 0, opacity: 0, scale: 0 }}
        animate={isInView ? { rotate: 45, opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.7, duration: 1, ease: [0.23, 1, 0.32, 1] }}
      />

      {/* Floating accent circle */}
      <motion.div
        className="absolute right-20 top-1/3 w-24 h-24 bg-gradient-to-br from-story-accent/20 to-transparent rounded-full blur-2xl"
        animate={isInView ? {
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
        } : {}}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Main content */}
      <div className="text-center z-10 px-8">
        <motion.p
          className="text-story-accent uppercase tracking-[0.3em] mb-4 text-sm font-medium"
          initial={{ opacity: 0, y: 20, letterSpacing: '0.1em' }}
          animate={isInView ? { opacity: 1, y: 0, letterSpacing: '0.3em' } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {intro.chapterLabel}
        </motion.p>

        <motion.h1
          className="font-display text-6xl md:text-8xl lg:text-9xl font-bold mb-6 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          <motion.span
            className="block"
            initial={{ y: 100, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            {intro.headline.line1}
          </motion.span>
          <motion.span
            className="block"
            initial={{ y: 100, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <GradientText>{intro.headline.line2}</GradientText>
          </motion.span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-story-muted max-w-2xl mx-auto font-light leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          {intro.subtitle}
        </motion.p>

        {/* Scroll prompt with animation */}
        <motion.div
          className="mt-16 flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2 }}
        >
          <motion.div 
            className="w-12 h-px bg-story-muted"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 1.3, duration: 0.5 }}
          />
          <span className="text-story-muted text-sm">{intro.scrollPrompt}</span>
          <motion.div 
            className="w-12 h-px bg-story-muted"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 1.3, duration: 0.5 }}
          />
        </motion.div>
      </div>

      {/* Animated particles - optimized with useMemo */}
      {particles.map((particle, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-story-accent/30 rounded-full"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

export default IntroPanel
