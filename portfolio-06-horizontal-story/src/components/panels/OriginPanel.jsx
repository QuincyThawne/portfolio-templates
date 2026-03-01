import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { siteConfig } from '../../data/portfolio.config'
import { staggerContainer, fadeSlide } from '../../utils/motion'

const OriginPanel = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const { origin, chapters } = siteConfig

  return (
    <div ref={ref} className="w-full h-full flex items-center relative">
      {/* Background */}
      <div className="chapter-number right-10 top-10">{chapters[1].number}</div>

      {/* Decorative timeline connector line */}
      <motion.div
        className="absolute left-0 top-1/2 w-full h-px bg-gradient-to-r from-transparent via-story-accent/20 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
        transition={{ delay: 0.2, duration: 1.5 }}
      />

      <div className="flex items-center gap-20 px-20">
        {/* Left: Story */}
        <motion.div 
          className="flex-1 max-w-lg"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.p 
            className="text-story-accent uppercase tracking-[0.3em] mb-4 text-sm font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            {origin.chapterLabel}
          </motion.p>
          
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-8 overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: 80, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              {origin.headline.line1}
            </motion.span>
            <motion.span
              className="block text-outline text-story-accent"
              initial={{ y: 80, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              {origin.headline.line2}
            </motion.span>
          </h2>

          {origin.description.map((paragraph, i) => (
            <motion.p 
              key={i}
              className={`text-lg ${i === 0 ? 'text-story-light' : 'text-story-muted'} leading-relaxed ${i < origin.description.length - 1 ? 'mb-6' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
            >
              {paragraph}
            </motion.p>
          ))}
        </motion.div>

        {/* Right: Timeline */}
        <motion.div 
          className="flex-1"
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="relative pl-8 border-l-2 border-story-accent/30">
            {origin.timeline.map((item, i) => (
              <motion.div
                key={i}
                className="mb-8 relative group"
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.7 + i * 0.15, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              >
                {/* Animated dot */}
                <motion.div 
                  className="absolute -left-[41px] w-4 h-4 bg-story-dark border-2 border-story-accent rounded-full"
                  whileHover={{ scale: 1.5, backgroundColor: '#ff6b35' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                />
                
                {/* Connecting line pulse */}
                <motion.div
                  className="absolute -left-[33px] top-4 w-px h-full bg-story-accent/50"
                  initial={{ scaleY: 0 }}
                  animate={isInView ? { scaleY: 1 } : {}}
                  transition={{ delay: 0.8 + i * 0.15, duration: 0.3 }}
                  style={{ transformOrigin: 'top' }}
                />
                
                {/* Content */}
                <motion.div 
                  className="flex items-start gap-4 group-hover:translate-x-2 transition-transform duration-300"
                >
                  <motion.span 
                    className="text-3xl"
                    animate={{ 
                      y: [0, -5, 0],
                      rotate: [0, 10, 0],
                    }}
                    transition={{ 
                      duration: 2 + i * 0.3, 
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  >
                    {item.icon}
                  </motion.span>
                  <div>
                    <span className="text-story-accent font-bold text-xl block">
                      {item.year}
                    </span>
                    <p className="text-story-light text-lg group-hover:text-white transition-colors">
                      {item.event}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default OriginPanel
