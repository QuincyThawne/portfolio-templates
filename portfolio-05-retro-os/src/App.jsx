import { useState, useEffect, useCallback } from 'react'
import Desktop from './components/Desktop'
import Taskbar from './components/Taskbar'
import Window from './components/Window'
import StartMenu from './components/StartMenu'
import BootScreen from './components/BootScreen'
import BSOD from './components/BSOD'
import AboutWindow from './components/windows/AboutWindow'
import ProjectsWindow from './components/windows/ProjectsWindow'
import SkillsWindow from './components/windows/SkillsWindow'
import ContactWindow from './components/windows/ContactWindow'
import NotepadWindow from './components/windows/NotepadWindow'
import ExperienceWindow from './components/windows/ExperienceWindow'
import TerminalWindow from './components/windows/TerminalWindow'
import MinesweeperWindow from './components/windows/MinesweeperWindow'

function App() {
  const [isBooting, setIsBooting] = useState(true)
  const [showStartMenu, setShowStartMenu] = useState(false)
  const [openWindows, setOpenWindows] = useState([])
  const [activeWindow, setActiveWindow] = useState(null)
  const [windowOrder, setWindowOrder] = useState([])
  const [showBSOD, setShowBSOD] = useState(false)
  const [konamiIndex, setKonamiIndex] = useState(0)

  // Konami code Easter egg: ↑↑↓↓←→←→BA
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA']

  const handleKeyDown = useCallback((e) => {
    if (e.code === konamiCode[konamiIndex]) {
      const newIndex = konamiIndex + 1
      if (newIndex === konamiCode.length) {
        setShowBSOD(true)
        setKonamiIndex(0)
      } else {
        setKonamiIndex(newIndex)
      }
    } else {
      setKonamiIndex(0)
    }
  }, [konamiIndex])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const openWindow = (windowId) => {
    if (!openWindows.includes(windowId)) {
      setOpenWindows([...openWindows, windowId])
    }
    bringToFront(windowId)
  }

  const closeWindow = (windowId) => {
    setOpenWindows(openWindows.filter(id => id !== windowId))
    setWindowOrder(windowOrder.filter(id => id !== windowId))
    if (activeWindow === windowId) {
      setActiveWindow(windowOrder[windowOrder.length - 2] || null)
    }
  }

  const minimizeWindow = (windowId) => {
    // Just remove from active focus, window stays in openWindows
    if (activeWindow === windowId) {
      const remainingWindows = windowOrder.filter(id => id !== windowId)
      setActiveWindow(remainingWindows[remainingWindows.length - 1] || null)
    }
  }

  const bringToFront = (windowId) => {
    setActiveWindow(windowId)
    setWindowOrder([...windowOrder.filter(id => id !== windowId), windowId])
  }

  const windowComponents = {
    about: AboutWindow,
    projects: ProjectsWindow,
    skills: SkillsWindow,
    contact: ContactWindow,
    notepad: NotepadWindow,
    experience: ExperienceWindow,
    terminal: TerminalWindow,
    minesweeper: MinesweeperWindow,
  }

  // Show BSOD Easter egg
  if (showBSOD) {
    return <BSOD onDismiss={() => setShowBSOD(false)} />
  }

  if (isBooting) {
    return <BootScreen onComplete={() => setIsBooting(false)} />
  }

  return (
    <div className="w-full h-full flex flex-col bg-os-teal no-select crt-effect">
      {/* Desktop area */}
      <div className="flex-1 relative overflow-hidden">
        <Desktop onOpenWindow={openWindow} />
        
        {/* Windows */}
        {openWindows.map(windowId => {
          const WindowComponent = windowComponents[windowId]
          if (!WindowComponent) return null
          
          return (
            <Window
              key={windowId}
              id={windowId}
              isActive={activeWindow === windowId}
              zIndex={windowOrder.indexOf(windowId)}
              onClose={() => closeWindow(windowId)}
              onMinimize={() => minimizeWindow(windowId)}
              onFocus={() => bringToFront(windowId)}
            >
              <WindowComponent />
            </Window>
          )
        })}

        {/* Start Menu */}
        {showStartMenu && (
          <StartMenu 
            onClose={() => setShowStartMenu(false)}
            onOpenWindow={(id) => {
              openWindow(id)
              setShowStartMenu(false)
            }}
          />
        )}
      </div>

      {/* Taskbar */}
      <Taskbar 
        onStartClick={() => setShowStartMenu(!showStartMenu)}
        startMenuOpen={showStartMenu}
        openWindows={openWindows}
        activeWindow={activeWindow}
        onWindowClick={bringToFront}
      />

      {/* Scanlines overlay for retro effect */}
      <div className="scanlines pointer-events-none" />
    </div>
  )
}

export default App
