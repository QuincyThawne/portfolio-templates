import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { aboutConfig, personalInfo, animationConfig } from '../data/portfolio'

// Animated counter component
const AnimatedCounter = ({ value, label, delay = 0 }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  
  // Extract number from value (e.g., "7+" -> 7)
  const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0
  const suffix = value.replace(/[0-9]/g, '')
  
  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="group"
    >
      <motion.span 
        className="text-4xl md:text-5xl font-display font-semibold block"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
      >
        {isInView ? (
          <motion.span
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 0.3, delay: delay + 0.3 }}
          >
            {value}
          </motion.span>
        ) : '0'}
      </motion.span>
      <p className="text-sm opacity-50 mt-2 group-hover:opacity-80 transition-opacity">{label}</p>
    </motion.div>
  )
}

const AboutSection = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['-20%', '20%'])
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1.2, 1])

  return (
    <section 
      id="about"
      ref={containerRef}
      className="py-24 md:py-32 lg:py-48"
    >
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-6 md:gap-8">
          {/* Left column - Number & Title */}
          <div className="col-span-12 md:col-span-4 lg:col-span-3">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="editorial-number text-6xl md:text-8xl"
            >
              {aboutConfig.sectionNumber}
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sm tracking-widest uppercase mt-4 reveal"
            >
              About
            </motion.h2>
          </div>

          {/* Right column - Content */}
          <div className="col-span-12 md:col-span-8 lg:col-span-9">
            <div className="grid grid-cols-12 gap-6 md:gap-8">
              {/* Main text */}
              <div className="col-span-12 lg:col-span-7">
                <motion.p 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="text-2xl md:text-display font-display leading-tight mb-8"
                >
                  {aboutConfig.headline}
                </motion.p>
                <motion.div 
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: animationConfig.ease.sharp }}
                  className="h-px bg-mag-black w-24 origin-left mb-8"
                />
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-base md:text-lg leading-relaxed opacity-70"
                >
                  {aboutConfig.description}
                </motion.p>
              </div>

              {/* Image */}
              <div className="col-span-12 lg:col-span-5">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="aspect-[3/4] relative overflow-hidden bg-mag-black/5 group"
                >
                  <motion.div
                    style={{ y: imageY, scale: imageScale }}
                    className="absolute inset-[-20%] bg-gradient-to-br from-mag-black/10 to-transparent"
                  >
                    {/* Placeholder for image - replace with actual image */}
                    <div className="w-full h-full flex items-center justify-center relative">
                      {personalInfo.avatar ? (
                        <img 
                          src={personalInfo.avatar} 
                          alt={personalInfo.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-6xl group-hover:scale-110 transition-transform duration-500">👤</span>
                      )}
                    </div>
                  </motion.div>
                  
                  {/* Image overlay on hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-mag-black/20 flex items-center justify-center"
                  >
                    <span className="text-mag-white text-sm tracking-widest uppercase">
                      {personalInfo.name}
                    </span>
                  </motion.div>
                </motion.div>
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="text-sm mt-4 opacity-50"
                >
                  {aboutConfig.imageCaption}
                </motion.p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 mt-12 md:mt-16 pt-8 border-t border-mag-black/10">
              {aboutConfig.stats.map((stat, i) => (
                <AnimatedCounter 
                  key={i}
                  value={stat.value}
                  label={stat.label}
                  delay={i * 0.1}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
