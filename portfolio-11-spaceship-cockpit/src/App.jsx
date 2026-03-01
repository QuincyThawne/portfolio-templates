import { useState } from 'react'
import CockpitFrame from './components/CockpitFrame'
import TopBar from './components/TopBar'
import LeftPanel from './components/LeftPanel'
import MainDisplay from './components/MainDisplay'
import RightPanel from './components/RightPanel'
import BottomBar from './components/BottomBar'

const App = () => {
  const [activeView, setActiveView] = useState('overview')

  return (
    <div className="min-h-screen relative">
      {/* Starfield Background */}
      <div className="starfield">
        <div className="stars" />
      </div>

      {/* Cockpit Interface */}
      <CockpitFrame>
        <div className="h-full flex flex-col">
          {/* Top Status Bar */}
          <TopBar />

          {/* Main Content Area */}
          <div className="flex-1 flex gap-4 p-4 overflow-hidden">
            {/* Left Navigation Panel */}
            <LeftPanel activeView={activeView} setActiveView={setActiveView} />

            {/* Main Display */}
            <MainDisplay activeView={activeView} />

            {/* Right Status Panel */}
            <RightPanel />
          </div>

          {/* Bottom Control Bar */}
          <BottomBar />
        </div>
      </CockpitFrame>
    </div>
  )
}

export default App
