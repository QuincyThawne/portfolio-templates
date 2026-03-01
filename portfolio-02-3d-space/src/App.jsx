import { useState, Suspense, useEffect, useCallback, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, AnimatePresence } from 'framer-motion'
import Scene from './components/Scene'
import Loader from './components/Loader'
import Navigation from './components/Navigation'
import ContentOverlay from './components/ContentOverlay'
import Cursor from './components/Cursor'
import { sections, siteConfig, sceneConfig } from './data/portfolio'

function App() {
  const [activeSection, setActiveSection] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Keyboard navigation
  const handleKeyDown = useCallback((e) => {
    if (isLoading) return

    const sectionIds = sections.map(s => s.id)
    const currentIndex = activeSection ? sectionIds.indexOf(activeSection) : -1

    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        e.preventDefault()
        if (currentIndex < sectionIds.length - 1) {
          setActiveSection(sectionIds[currentIndex + 1])
        } else if (currentIndex === -1) {
          setActiveSection(sectionIds[0])
        }
        break
      case 'ArrowUp':
      case 'ArrowLeft':
        e.preventDefault()
        if (currentIndex > 0) {
          setActiveSection(sectionIds[currentIndex - 1])
        } else if (currentIndex === 0) {
          setActiveSection(null)
        }
        break
      case 'Escape':
        setActiveSection(null)
        break
      case '1':
      case '2':
      case '3':
      case '4':
        const index = parseInt(e.key) - 1
        if (index < sectionIds.length) {
          setActiveSection(sectionIds[index])
        }
        break
      default:
        break
    }
  }, [activeSection, isLoading])

  // Scroll navigation with debounce
  const lastScrollTime = useRef(0)
  const handleWheel = useCallback((e) => {
    if (isLoading) return

    const now = Date.now()
    // Debounce: only process scroll every 500ms
    if (now - lastScrollTime.current < 500) return
    lastScrollTime.current = now

    const sectionIds = sections.map(s => s.id)
    const currentIndex = activeSection ? sectionIds.indexOf(activeSection) : -1
    
    if (e.deltaY > 30) {
      // Scroll down - go to next section
      if (currentIndex < sectionIds.length - 1) {
        setActiveSection(sectionIds[currentIndex + 1])
      }
    } else if (e.deltaY < -30) {
      // Scroll up - go to previous section or close
      if (currentIndex > 0) {
        setActiveSection(sectionIds[currentIndex - 1])
      } else if (currentIndex === 0) {
        setActiveSection(null)
      }
    }
  }, [isLoading, activeSection])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('wheel', handleWheel)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('wheel', handleWheel)
    }
  }, [handleKeyDown, handleWheel])

  return (
    <div className="relative w-full h-full bg-void-black">
      {/* Custom cursor */}
      <Cursor />

      {/* Loading screen */}
      <AnimatePresence>
        {isLoading && <Loader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* 3D Canvas */}
      <Canvas
        camera={{ position: sceneConfig.camera.position, fov: sceneConfig.camera.fov }}
        dpr={[1, 2]}
        className="absolute inset-0"
      >
        <Suspense fallback={null}>
          <Scene 
            sections={sections}
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            isLoading={isLoading}
          />
        </Suspense>
      </Canvas>

      {/* Navigation */}
      <Navigation 
        sections={sections} 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
      />

      {/* Content overlay */}
      <AnimatePresence>
        {activeSection && (
          <ContentOverlay 
            section={activeSection} 
            onClose={() => setActiveSection(null)} 
          />
        )}
      </AnimatePresence>

      {/* Scanline overlay for retro effect */}
      <div className="scanlines pointer-events-none" />

      {/* Intro text */}
      {!isLoading && !activeSection && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute bottom-12 md:bottom-20 left-1/2 -translate-x-1/2 text-center pointer-events-none px-4 w-full max-w-lg"
        >
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold shimmer-text mb-3 md:mb-4">
            {siteConfig.name}
          </h1>
          <p className="text-white/60 text-sm md:text-lg mb-4">
            {siteConfig.tagline}
          </p>
          
          {/* Mobile swipe hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="md:hidden flex flex-col items-center gap-2"
          >
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-white/40 text-xs"
            >
              Tap menu to explore
            </motion.div>
          </motion.div>

          {/* Desktop scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="hidden md:flex flex-col items-center gap-2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
            >
              <motion.div
                animate={{ y: [0, 8, 0], opacity: [1, 0, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-white/50 rounded-full"
              />
            </motion.div>
            <span className="text-white/30 text-xs">Scroll to explore</span>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

export default App
