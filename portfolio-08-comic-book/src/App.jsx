import Header from './components/Header'
import HeroPanel from './components/HeroPanel'
import AboutPanel from './components/AboutPanel'
import SkillsPanel from './components/SkillsPanel'
import ProjectsPanel from './components/ProjectsPanel'
import ContactPanel from './components/ContactPanel'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className="min-h-screen bg-comic-cream">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <HeroPanel />
        <AboutPanel />
        <SkillsPanel />
        <ProjectsPanel />
        <ContactPanel />
      </main>
      
      <Footer />
    </div>
  )
}

export default App
