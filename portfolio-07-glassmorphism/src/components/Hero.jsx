import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { MagneticButton, GradientText } from './ui'
import { easings } from '../utils/motion'

const Hero = () => {
  const { hero } = siteConfig

  return (
    <section className="min-h-screen flex items-center justify-center relative px-6 pt-20">
      <div className="max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.2, ease: easings.elegant }}
        >
          <motion.span 
            className="w-2 h-2 bg-aurora-cyan rounded-full"
            animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-sm text-white/80">{hero.badge.text}</span>
        </motion.div>

        {/* Title with enhanced animation */}
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {hero.headline.lines.map((line, i) => (
            <motion.span
              key={i}
              className={`block ${line === hero.headline.highlighted ? '' : ''}`}
              initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.3 + i * 0.15, duration: 0.8, ease: easings.elegant }}
            >
              {line === hero.headline.highlighted ? (
                <GradientText>{line}</GradientText>
              ) : (
                line
              )}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          {hero.subtitle}
        </motion.p>

        {/* CTA Buttons with magnetic effect */}
        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <MagneticButton href={hero.cta.primary.href} variant="primary">
            {hero.cta.primary.text}
          </MagneticButton>
          
          <MagneticButton href={hero.cta.secondary.href} variant="secondary">
            {hero.cta.secondary.text}
          </MagneticButton>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ 
            opacity: { delay: 1.2 },
            y: { repeat: Infinity, duration: 2, ease: 'easeInOut' }
          }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
            <motion.div 
              className="w-1.5 h-3 bg-gradient-to-b from-aurora-pink to-aurora-purple rounded-full"
              animate={{ y: [0, 8, 0], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>

      {/* Floating elements with enhanced animations */}
      <motion.div
        className="absolute top-1/4 left-10 w-20 h-20 glass rounded-2xl"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: 1, 
          scale: 1,
          y: [0, -20, 0], 
          rotate: [12, 20, 12],
        }}
        transition={{ 
          opacity: { delay: 1 },
          scale: { delay: 1 },
          y: { repeat: Infinity, duration: 4, ease: 'easeInOut' },
          rotate: { repeat: Infinity, duration: 4, ease: 'easeInOut' },
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-10 w-16 h-16 glass-purple rounded-full"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: 1, 
          scale: 1,
          y: [0, 20, 0],
        }}
        transition={{ 
          opacity: { delay: 1.2 },
          scale: { delay: 1.2 },
          y: { repeat: Infinity, duration: 3, delay: 0.5, ease: 'easeInOut' },
        }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-12 h-12 glass-blue rounded-xl"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: 1, 
          scale: 1,
          y: [0, -15, 0], 
          x: [0, 10, 0],
        }}
        transition={{ 
          opacity: { delay: 1.4 },
          scale: { delay: 1.4 },
          y: { repeat: Infinity, duration: 5, ease: 'easeInOut' },
          x: { repeat: Infinity, duration: 5, ease: 'easeInOut' },
        }}
      />

      {/* Additional floating particle */}
      <motion.div
        className="absolute top-1/2 left-1/4 w-8 h-8 glass-pink rounded-full opacity-60"
        animate={{ 
          y: [0, -25, 0],
          x: [0, 15, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ 
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </section>
  )
}

export default Hero
