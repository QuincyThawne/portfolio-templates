import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { siteConfig } from '../../data/portfolio.config'
import { GradientText } from '../AnimatedText'

const PhilosophyPanel = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const { philosophy, chapters } = siteConfig

  return (
    <div ref={ref} className="w-full h-full flex items-center relative">
      <div className="chapter-number left-10 top-10">{chapters[4].number}</div>

      {/* Floating quote marks decoration */}
      <motion.div
        className="absolute top-1/4 left-1/4 text-[200px] font-display text-story-accent/5 select-none pointer-events-none"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.3, duration: 1 }}
      >
        "
      </motion.div>
      <motion.div
        className="absolute bottom-1/4 right-1/4 text-[200px] font-display text-story-accent/5 select-none pointer-events-none rotate-180"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.5, duration: 1 }}
      >
        "
      </motion.div>

      <div className="w-full px-20">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.p 
            className="text-story-accent uppercase tracking-[0.3em] mb-4 text-sm font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            {philosophy.chapterLabel}
          </motion.p>
          <h2 className="font-display text-5xl md:text-6xl font-bold overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: 80, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              {philosophy.headline.prefix}{' '}
            </motion.span>
            <motion.span
              className="inline-block"
              initial={{ y: 80, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              <GradientText>{philosophy.headline.highlight}</GradientText>
            </motion.span>
          </h2>
        </motion.div>

        {/* Quote */}
        <motion.blockquote
          className="max-w-3xl mx-auto text-center mb-20 relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <motion.p 
            className="font-display text-2xl md:text-3xl italic text-story-light/90 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            {philosophy.quote.text}
          </motion.p>
          <motion.footer 
            className="mt-6 text-story-accent font-medium"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7 }}
          >
            {philosophy.quote.attribution}
          </motion.footer>
          
          {/* Quote underline accent */}
          <motion.div
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-transparent via-story-accent to-transparent"
            initial={{ width: 0 }}
            animate={isInView ? { width: 200 } : {}}
            transition={{ delay: 0.8, duration: 0.6 }}
          />
        </motion.blockquote>

        {/* Beliefs */}
        <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto">
          {philosophy.beliefs.map((belief, i) => (
            <motion.div
              key={belief.title}
              className="text-center group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.15, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              <motion.div 
                className="text-5xl mb-4 inline-block"
                animate={isInView ? {
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0],
                } : {}}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.3,
                }}
                whileHover={{ scale: 1.2 }}
              >
                {belief.icon}
              </motion.div>
              <motion.h3 
                className="font-display text-xl font-bold mb-3 text-story-accent group-hover:text-story-light transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                {belief.title}
              </motion.h3>
              <p className="text-story-muted leading-relaxed group-hover:text-story-light/80 transition-colors">
                {belief.description}
              </p>
              
              {/* Hover underline */}
              <motion.div
                className="h-0.5 bg-story-accent/50 mx-auto mt-4 rounded-full"
                initial={{ width: 0 }}
                whileHover={{ width: '50%' }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PhilosophyPanel
