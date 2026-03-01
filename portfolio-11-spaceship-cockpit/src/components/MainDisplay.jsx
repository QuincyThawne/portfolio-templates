import { motion, AnimatePresence } from 'framer-motion'
import OverviewView from './views/OverviewView'
import AboutView from './views/AboutView'
import SkillsView from './views/SkillsView'
import ProjectsView from './views/ProjectsView'
import ContactView from './views/ContactView'
import { panelRevealScale, viewTransition } from '../utils/motion'

const views = {
  overview: OverviewView,
  about: AboutView,
  skills: SkillsView,
  projects: ProjectsView,
  contact: ContactView,
}

const MainDisplay = ({ activeView }) => {
  const ViewComponent = views[activeView] || OverviewView

  return (
    <motion.div 
      className="flex-1 panel p-6 overflow-y-auto relative"
      {...panelRevealScale(0.4)}
    >
      {/* View Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="led active" />
          <span className="font-mono text-xs text-ship-muted uppercase">
            ACTIVE MODULE
          </span>
        </div>
        <span className="font-mono text-xs text-ship-glow">
          {activeView.toUpperCase()}_DISPLAY.SYS
        </span>
      </div>

      {/* View Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeView}
          initial={viewTransition.initial}
          animate={viewTransition.animate}
          exit={viewTransition.exit}
          transition={viewTransition.transition}
        >
          <ViewComponent />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

export default MainDisplay
