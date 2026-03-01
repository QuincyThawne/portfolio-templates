import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { siteConfig } from '../../data/portfolio.config'
import { GradientText } from '../AnimatedText'
import MagneticButton from '../MagneticButton'

const FuturePanel = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const { contact, socials, branding, chapters } = siteConfig

  return (
    <div ref={ref} className="w-full h-full flex items-center justify-center relative">
      <div className="chapter-number right-10 bottom-10">{chapters[5].number}</div>

      {/* Decorative animated rings */}
      <motion.div
        className="absolute w-[600px] h-[600px] border border-story-accent/10 rounded-full"
        initial={{ scale: 0.8, opacity: 0, rotate: 0 }}
        animate={isInView ? { scale: 1, opacity: 1, rotate: 360 } : {}}
        transition={{ delay: 0.3, duration: 20, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] border border-story-accent/15 rounded-full"
        initial={{ scale: 0.8, opacity: 0, rotate: 0 }}
        animate={isInView ? { scale: 1, opacity: 1, rotate: -360 } : {}}
        transition={{ delay: 0.4, duration: 25, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] border border-story-accent/20 rounded-full"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: 0.5, duration: 1 }}
      />

      {/* Pulsing glow center */}
      <motion.div
        className="absolute w-32 h-32 bg-story-accent/20 rounded-full blur-3xl"
        animate={isInView ? {
          scale: [1, 1.5, 1],
          opacity: [0.2, 0.4, 0.2],
        } : {}}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="text-center z-10 px-8 max-w-3xl">
        <motion.p
          className="text-story-accent uppercase tracking-[0.3em] mb-4 text-sm font-medium"
          initial={{ opacity: 0, y: 20, letterSpacing: '0.1em' }}
          animate={isInView ? { opacity: 1, y: 0, letterSpacing: '0.3em' } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {contact.chapterLabel}
        </motion.p>

        <motion.h2
          className="font-display text-5xl md:text-7xl font-bold mb-6 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          <motion.span
            className="block"
            initial={{ y: 100, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            {contact.headline.line1}
          </motion.span>
          <motion.span
            className="block"
            initial={{ y: 100, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <GradientText>{contact.headline.line2}</GradientText>
          </motion.span>
        </motion.h2>

        <motion.p
          className="text-xl text-story-muted mb-10 max-w-xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          {contact.description}
        </motion.p>

        {/* CTA Button with magnetic effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
        >
          <MagneticButton
            as="a"
            href={contact.cta.href}
            className="inline-block px-10 py-4 bg-story-accent text-story-dark font-bold 
                       rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,107,53,0.5)] mb-12"
            strength={0.3}
          >
            {contact.cta.text}
          </MagneticButton>
        </motion.div>

        {/* Social links with stagger animation */}
        <motion.div
          className="flex justify-center gap-6"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          {socials.map((social, i) => (
            <motion.a
              key={social.name}
              href={social.url}
              className="flex items-center gap-2 text-story-muted hover:text-story-accent 
                         transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1 + i * 0.1 }}
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.span
                className="text-lg"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
              >
                {social.icon}
              </motion.span>
              <span className="group-hover:underline underline-offset-4">{social.name}</span>
            </motion.a>
          ))}
        </motion.div>

        {/* Copyright */}
        <motion.p
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-story-muted/50 text-sm"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 }}
        >
          {branding.copyright}
        </motion.p>
      </div>

      {/* Floating particles around CTA */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-story-accent/30 rounded-full"
          style={{
            left: `calc(50% + ${Math.cos(i * Math.PI / 4) * 200}px)`,
            top: `calc(50% + ${Math.sin(i * Math.PI / 4) * 200}px)`,
          }}
          animate={isInView ? {
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.7, 0.3],
          } : {}}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.2,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

export default FuturePanel
