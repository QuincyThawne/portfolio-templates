import { useState } from 'react'
import Header from './components/Header'
import Room from './components/Room'
import InfoModal from './components/InfoModal'
import { siteConfig } from './data/portfolio.config'

const App = () => {
  const [selectedItem, setSelectedItem] = useState(null)
  const { branding, ambientEffects } = siteConfig

  return (
    <div className="min-h-screen relative">
      {/* Ambient lighting effects */}
      {ambientEffects.map((effect, i) => (
        <div 
          key={i}
          className={`ambient-glow ${effect.color} ${effect.size} ${effect.position}`} 
        />
      ))}

      <Header />

      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {branding.heroTitle} <span className="text-room-accent">{branding.heroHighlight}</span>
          </h2>
          <p className="text-room-gray max-w-xl mx-auto">
            {branding.heroTagline}
          </p>
        </div>

        <Room setSelectedItem={setSelectedItem} />

        <div className="text-center mt-12 text-room-gray">
          <p className="text-sm">{branding.interactionHint}</p>
        </div>
      </main>

      <InfoModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  )
}

export default App
