import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { ComicPanel, ComicButton, SpeechBubble, ActionText, PowEffect } from './ui'
import { easings, getColorValue } from '../utils/motion'

const HeroPanel = () => {
  const { hero, identity } = siteConfig

  return (
    <section className="grid md:grid-cols-2 gap-4 mb-8">
      {/* Main hero panel */}
      <ComicPanel 
        className="p-8 md:p-12 relative overflow-hidden"
        color={getColorValue('blue')}
        effect="speedLines"
        delay={0}
      >
        {/* Content */}
        <div className="relative z-10">
          <SpeechBubble className="mb-6 inline-block bg-white" delay={0.3}>
            <p className="font-body text-lg">{hero.greeting.text}</p>
          </SpeechBubble>

          <motion.h1 
            className="font-comic text-5xl md:text-7xl text-comic-yellow action-text mb-4"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
          >
            {hero.headline.lines.map((line, i) => (
              <span key={i}>
                {line}
                {i < hero.headline.lines.length - 1 && <br />}
              </span>
            ))}
          </motion.h1>

          <motion.p 
            className="font-body text-xl text-white mb-8 max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {hero.subtitle}
          </motion.p>

          <motion.div 
            className="flex gap-4 flex-wrap"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <ComicButton 
              href={hero.cta.primary.href}
              color={getColorValue(hero.cta.primary.color)}
              className="text-comic-black"
              size="lg"
            >
              {hero.cta.primary.text}
            </ComicButton>
            <ComicButton 
              href={hero.cta.secondary.href}
              color={getColorValue(hero.cta.secondary.color)}
              className="text-comic-black"
              size="lg"
            >
              {hero.cta.secondary.text}
            </ComicButton>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <motion.div 
          className="absolute -bottom-10 -right-10 text-9xl pointer-events-none"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          {hero.decorations.emoji}
        </motion.div>
      </ComicPanel>

      {/* Side panels */}
      <div className="grid gap-4">
        {/* POW effect panel */}
        <ComicPanel 
          className="p-6 starburst flex items-center justify-center"
          delay={0.2}
        >
          <PowEffect pulse>
            <ActionText 
              color={getColorValue('red')} 
              className="text-5xl md:text-7xl"
              animate={false}
            >
              {hero.decorations.actionWord}
            </ActionText>
          </PowEffect>
        </ComicPanel>

        {/* Stats panel */}
        <ComicPanel 
          className="p-6 halftone"
          color={getColorValue('pink')}
          delay={0.4}
        >
          <div className="grid grid-cols-3 gap-4 text-center relative z-10">
            {hero.stats.map((stat, i) => (
              <motion.div 
                key={stat.label}
                className="bg-white border-2 border-comic-black p-3"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1, ease: easings.bounce }}
                whileHover={{ scale: 1.05, rotate: [-2, 2, 0] }}
              >
                <div 
                  className="font-comic text-3xl"
                  style={{ color: getColorValue(stat.color) }}
                >
                  {stat.value}
                </div>
                <div className="font-body text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </ComicPanel>
      </div>
    </section>
  )
}

export default HeroPanel
