import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { siteConfig } from '../data/portfolio.config'
import { ComicPanel, ComicButton, SpeechBubble, ActionText } from './ui'
import { easings, getColorValue } from '../utils/motion'

const AboutPanel = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const { about } = siteConfig

  // Simple markdown-like bold parsing
  const parseText = (text) => {
    const parts = text.split(/\*\*(.*?)\*\*/g)
    return parts.map((part, i) => 
      i % 2 === 1 ? <strong key={i}>{part}</strong> : part
    )
  }

  return (
    <section id="about" className="mb-8" ref={ref}>
      <motion.div 
        className="grid md:grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: easings.smooth }}
      >
        {/* Title panel */}
        <ComicPanel 
          className="p-6 flex items-center justify-center"
          color={getColorValue('cyan')}
          animate={false}
        >
          <h2 className="font-comic text-4xl md:text-5xl action-text text-comic-yellow transform -rotate-3">
            {about.panelTitle}
          </h2>
        </ComicPanel>

        {/* Story panel */}
        <div className="md:col-span-2 comic-panel p-6 bg-white">
          <div className="relative">
            {/* Panel number */}
            <div className="absolute -top-2 -left-2 bg-comic-black text-white font-comic px-2 py-1 text-sm z-20">
              {about.panelNumber}
            </div>

            <div className="pt-4">
              <SpeechBubble 
                className="mb-6" 
                delay={isInView ? 0.3 : 0}
                animate={isInView}
              >
                <p className="font-body text-lg">{about.quote}</p>
              </SpeechBubble>

              {about.paragraphs.map((paragraph, i) => (
                <motion.p 
                  key={i}
                  className="font-body text-lg leading-relaxed mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  {parseText(paragraph)}
                </motion.p>
              ))}

              <motion.div 
                className="flex gap-2 flex-wrap mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
              >
                {about.badges.map((badge, i) => (
                  <motion.span
                    key={badge.text}
                    className="comic-button px-3 py-1 text-sm font-comic cursor-default"
                    style={{ backgroundColor: getColorValue(badge.color) }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.7 + i * 0.05 }}
                    whileHover={{ scale: 1.05, rotate: [-2, 2, 0] }}
                  >
                    {badge.text}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Timeline panels */}
      <div className="grid md:grid-cols-4 gap-4 mt-4">
        {about.timeline.map((item, i) => (
          <motion.div
            key={item.year}
            className="comic-panel p-4 text-center"
            style={{ backgroundColor: getColorValue(item.color) }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 + i * 0.1, ease: easings.bounce }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <motion.div 
              className="text-4xl mb-2"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }}
            >
              {item.emoji}
            </motion.div>
            <div className="font-comic text-2xl text-white action-text">{item.year}</div>
            <div className="font-body text-sm mt-1 text-white">{item.event}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default AboutPanel
