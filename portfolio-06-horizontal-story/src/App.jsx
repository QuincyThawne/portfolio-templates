import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { siteConfig } from './data/portfolio.config'
import Navigation from './components/Navigation'
import ProgressIndicator from './components/ProgressIndicator'
import CustomCursor from './components/CustomCursor'
import IntroPanel from './components/panels/IntroPanel'
import OriginPanel from './components/panels/OriginPanel'
import SkillsPanel from './components/panels/SkillsPanel'
import WorkPanel from './components/panels/WorkPanel'
import PhilosophyPanel from './components/panels/PhilosophyPanel'
import FuturePanel from './components/panels/FuturePanel'

gsap.registerPlugin(ScrollTrigger)

// Panel component mapping
const panelComponents = {
  intro: IntroPanel,
  origin: OriginPanel,
  skills: SkillsPanel,
  work: WorkPanel,
  philosophy: PhilosophyPanel,
  future: FuturePanel,
}

const App = () => {
  const containerRef = useRef(null)
  const scrollContainerRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [currentPanel, setCurrentPanel] = useState(0)

  // Get panels from centralized config
  const panels = siteConfig.chapters.map(chapter => ({
    id: chapter.id,
    title: chapter.title,
    component: panelComponents[chapter.id],
  }))

  useEffect(() => {
    const container = containerRef.current
    const scrollContainer = scrollContainerRef.current

    // Calculate total width for horizontal scroll
    const totalWidth = scrollContainer.scrollWidth - window.innerWidth

    // Create horizontal scroll animation with smooth easing
    const scrollTween = gsap.to(scrollContainer, {
      x: -totalWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: () => `+=${totalWidth}`,
        scrub: 1.5, // Smoother scrub
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setProgress(self.progress)
          const newPanel = Math.min(
            Math.floor(self.progress * panels.length),
            panels.length - 1
          )
          setCurrentPanel(newPanel)
        }
      }
    })

    // Refresh ScrollTrigger on resize with debounce
    let resizeTimer
    const handleResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh()
      }, 250)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      scrollTween.kill()
      window.removeEventListener('resize', handleResize)
      clearTimeout(resizeTimer)
    }
  }, [panels.length])

  const scrollToPanel = (index) => {
    const totalWidth = scrollContainerRef.current.scrollWidth - window.innerWidth
    const targetProgress = index / (panels.length - 1)
    const targetScroll = targetProgress * totalWidth

    // Use GSAP for smooth scrolling
    gsap.to(window, {
      scrollTo: { y: targetScroll },
      duration: 1.2,
      ease: 'power3.inOut',
    })
  }

  return (
    <div className="relative cursor-none">
      {/* Custom cursor - hidden on touch devices */}
      <div className="hidden md:block">
        <CustomCursor />
      </div>
      
      <Navigation 
        panels={panels} 
        currentPanel={currentPanel} 
        onNavigate={scrollToPanel}
        branding={siteConfig.branding}
      />
      
      <ProgressIndicator progress={progress} panelCount={panels.length} />

      <div ref={containerRef} className="relative overflow-hidden">
        <div 
          ref={scrollContainerRef} 
          className="horizontal-scroll-container"
        >
          {panels.map(({ id, component: PanelComponent }, index) => (
            <div key={id} className="panel" data-panel={id}>
              <PanelComponent index={index} />
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint - fades out after first scroll */}
      <div 
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 text-story-muted text-sm transition-opacity duration-500 ${
          progress > 0.05 ? 'opacity-0 pointer-events-none' : 'opacity-50'
        }`}
      >
        <span>Scroll to explore</span>
        <span className="animate-bounce">→</span>
      </div>
    </div>
  )
}

export default App
