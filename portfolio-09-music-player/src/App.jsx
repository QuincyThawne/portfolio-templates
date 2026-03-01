import { useState } from 'react'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import NowPlaying from './components/NowPlaying'
import { siteConfig } from './data/portfolio.config'

const App = () => {
  const { nowPlaying: nowPlayingConfig } = siteConfig
  const [currentView, setCurrentView] = useState('home')
  const [currentTrack, setCurrentTrack] = useState({
    ...nowPlayingConfig.defaultTrack,
    isPlaying: true,
  })

  return (
    <div className="h-screen flex flex-col bg-player-darker">
      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar currentView={currentView} setCurrentView={setCurrentView} />

        {/* Main content */}
        <MainContent 
          currentView={currentView} 
          setCurrentTrack={setCurrentTrack}
          currentTrack={currentTrack}
        />
      </div>

      {/* Now Playing bar */}
      <NowPlaying track={currentTrack} setTrack={setCurrentTrack} />
    </div>
  )
}

export default App
