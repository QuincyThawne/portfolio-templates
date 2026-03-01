import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import MarqueeSection from './components/MarqueeSection'
import AboutSection from './components/AboutSection'
import WorkSection from './components/WorkSection'
import SkillsSection from './components/SkillsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import { siteConfig } from './data/portfolio'

gsap.registerPlugin(ScrollTrigger)

// Scroll progress indicator component
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll()
  
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-0.5 md:h-1 bg-mag-black origin-left z-50"
      style={{ scaleX: scrollYProgress }}
    />
  )
}

// Loading screen component
const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 500)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 100)
    
    return () => clearInterval(interval)
  }, [onComplete])
  
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-mag-black text-mag-white z-[100] flex flex-col items-center justify-center px-6"
    >
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-5xl font-display font-semibold mb-8 text-center"
      >
        {siteConfig.name}
      </motion.h1>
      
      {/* Progress bar */}
      <div className="w-48 md:w-64 h-px bg-mag-white/20 relative overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-mag-white"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-sm opacity-50 mt-4 font-mono"
      >
        {Math.min(Math.floor(progress), 100)}%
      </motion.p>
    </motion.div>
  )
}

function App() {
  const containerRef = useRef(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Initialize smooth scroll with GSAP
    const ctx = gsap.context(() => {
      // Reveal animations
      gsap.utils.toArray('.reveal').forEach((elem) => {
        gsap.fromTo(elem,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: elem,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )
      })

      // Line draw animations
      gsap.utils.toArray('.line-draw').forEach((elem) => {
        gsap.to(elem, {
          scaleX: 1,
          duration: 1.5,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: elem,
            start: 'top 85%',
          },
        })
      })

      // Parallax images
      gsap.utils.toArray('.parallax-img').forEach((elem) => {
        gsap.to(elem, {
          yPercent: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: elem,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [isLoading])

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      
      <motion.div 
        ref={containerRef} 
        className="min-h-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <ScrollProgress />
        <Header />
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <WorkSection />
        <MarqueeSection reverse />
        <SkillsSection />
        <ContactSection />
        <Footer />
      </motion.div>
    </>
  )
}

export default App
