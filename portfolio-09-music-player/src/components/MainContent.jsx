import { motion } from 'framer-motion'
import HomeView from './views/HomeView'
import AboutView from './views/AboutView'
import SkillsView from './views/SkillsView'
import ProjectsView from './views/ProjectsView'
import ContactView from './views/ContactView'
import { viewTransition } from '../utils/motion'

const MainContent = ({ currentView, setCurrentTrack, currentTrack }) => {
  const renderView = () => {
    switch (currentView) {
      case 'about':
        return <AboutView />
      case 'skills':
        return <SkillsView />
      case 'projects':
        return <ProjectsView setCurrentTrack={setCurrentTrack} currentTrack={currentTrack} />
      case 'contact':
        return <ContactView />
      default:
        return <HomeView setCurrentTrack={setCurrentTrack} />
    }
  }

  return (
    <main className="flex-1 bg-gradient-to-b from-player-hover to-player-dark overflow-y-auto">
      <motion.div
        key={currentView}
        initial={viewTransition.initial}
        animate={viewTransition.animate}
        transition={viewTransition.transition}
        className="p-8"
      >
        {renderView()}
      </motion.div>
    </main>
  )
}

export default MainContent
