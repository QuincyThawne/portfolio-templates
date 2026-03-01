import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './components/Header'
import CharacterPanel from './components/CharacterPanel'
import QuestLog from './components/QuestLog'
import SkillTree from './components/SkillTree'
import Inventory from './components/Inventory'
import AchievementPopup from './components/AchievementPopup'
import { siteConfig } from './data/portfolio.config'
import { tabHover, tabTap } from './utils/motion'

const { tabs, defaultAchievement } = siteConfig

const App = () => {
  const [activeTab, setActiveTab] = useState('character')
  const [showAchievement, setShowAchievement] = useState(false)

  // Show welcome achievement on first visit
  useEffect(() => {
    const hasVisited = localStorage.getItem('rpg-portfolio-visited')
    if (!hasVisited) {
      setTimeout(() => {
        setShowAchievement(true)
        localStorage.setItem('rpg-portfolio-visited', 'true')
      }, 1000)
    }
  }, [])

  // Auto-hide achievement after delay
  useEffect(() => {
    if (showAchievement) {
      const timer = setTimeout(() => setShowAchievement(false), 5000)
      return () => clearTimeout(timer)
    }
  }, [showAchievement])

  const renderContent = () => {
    switch (activeTab) {
      case 'character':
        return <CharacterPanel />
      case 'quests':
        return <QuestLog />
      case 'skills':
        return <SkillTree />
      case 'inventory':
        return <Inventory />
      default:
        return <CharacterPanel />
    }
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <Header />

      {/* Navigation Tabs */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="flex gap-2 flex-wrap">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rpg-button flex items-center gap-2 ${
                activeTab === tab.id ? 'bg-rpg-gold/20' : ''
              }`}
              whileHover={tabHover}
              whileTap={tabTap}
            >
              <span>{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <main className="max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Achievement Popup */}
      <AnimatePresence>
        {showAchievement && (
          <AchievementPopup 
            title={defaultAchievement.title}
            description={defaultAchievement.description}
            onClose={() => setShowAchievement(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
