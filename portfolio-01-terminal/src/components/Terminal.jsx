import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import TypeWriter from './TypeWriter'
import CommandSuggestions from './CommandSuggestions'
import { processCommand, getWelcomeMessage } from '../utils/commands'
import { availableCommands, identity } from '../data/portfolio'
import { useTerminalSounds } from '../hooks/useTerminalSounds'

const Terminal = () => {
  const [history, setHistory] = useState([getWelcomeMessage()])
  const [currentInput, setCurrentInput] = useState('')
  const [commandHistory, setCommandHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const inputRef = useRef(null)
  const terminalRef = useRef(null)
  
  const { playKeypress, playEnter, playError, playTabComplete } = useTerminalSounds(soundEnabled)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      playEnter()
      executeCommand()
      setShowSuggestions(false)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1
        setHistoryIndex(newIndex)
        setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex])
      }
      setShowSuggestions(false)
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex])
      } else {
        setHistoryIndex(-1)
        setCurrentInput('')
      }
      setShowSuggestions(false)
    } else if (e.key === 'Tab') {
      e.preventDefault()
      // Auto-complete functionality
      const matches = availableCommands.filter(cmd => cmd.startsWith(currentInput.toLowerCase()))
      if (matches.length === 1) {
        setCurrentInput(matches[0])
        playTabComplete()
        setShowSuggestions(false)
      } else if (matches.length > 1) {
        setShowSuggestions(true)
      }
    } else if (e.ctrlKey && e.key === 'l') {
      e.preventDefault()
      setHistory([])
    } else if (e.key === 'Escape') {
      setShowSuggestions(false)
    }
  }

  const handleInputChange = (e) => {
    setCurrentInput(e.target.value)
    playKeypress()
    // Show suggestions when typing
    if (e.target.value.length > 0) {
      const matches = availableCommands.filter(cmd => cmd.startsWith(e.target.value.toLowerCase()))
      setShowSuggestions(matches.length > 0 && matches.length <= 6)
    } else {
      setShowSuggestions(false)
    }
  }

  const handleSuggestionSelect = (cmd) => {
    setCurrentInput(cmd)
    setShowSuggestions(false)
    playTabComplete()
    inputRef.current?.focus()
  }

  const executeCommand = () => {
    const trimmedInput = currentInput.trim()
    
    if (trimmedInput) {
      setCommandHistory(prev => [...prev, trimmedInput])
    }
    
    const inputLine = {
      type: 'input',
      content: trimmedInput,
      prompt: `${identity.handle}@portfolio:~$`
    }
    
    const output = processCommand(trimmedInput)
    
    // Play error sound for unknown commands
    if (output.color === 'text-terminal-red' && trimmedInput) {
      playError()
    }
    
    if (trimmedInput.toLowerCase() === 'clear') {
      setHistory([])
    } else {
      setHistory(prev => [...prev, inputLine, output])
    }
    
    setCurrentInput('')
    setHistoryIndex(-1)
  }

  const handleTerminalClick = () => {
    inputRef.current?.focus()
  }

  const renderHistoryItem = (item, index) => {
    if (item.type === 'input') {
      return (
        <div key={index} className="flex items-start gap-2">
          <span className="text-terminal-cyan shrink-0">{item.prompt}</span>
          <span className="text-terminal-green">{item.content}</span>
        </div>
      )
    }
    
    if (item.type === 'ascii') {
      return (
        <pre key={index} className={`text-xs sm:text-sm ${item.color || 'text-terminal-green'} whitespace-pre-wrap`}>
          {item.content}
        </pre>
      )
    }
    
    if (item.type === 'table') {
      return (
        <div key={index} className="my-2">
          {item.content}
        </div>
      )
    }
    
    if (item.type === 'component') {
      return <div key={index}>{item.content}</div>
    }

    return (
      <TypeWriter
        key={index}
        text={item.content}
        className={`${item.color || 'text-terminal-green'} ${item.glow ? 'glow' : ''}`}
        speed={item.speed || 5}
      />
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-10 pt-8 pb-4 px-2 sm:px-4"
      onClick={handleTerminalClick}
    >
      <div className="max-w-6xl mx-auto h-full flex flex-col">
        {/* Terminal window */}
        <div className="bg-terminal-bg/90 backdrop-blur border border-terminal-dark-green rounded-lg overflow-hidden flex-1 flex flex-col shadow-2xl shadow-terminal-green/10">
          {/* Terminal header */}
          <div className="flex items-center justify-between px-4 py-2 bg-terminal-dark-green/50 border-b border-terminal-dark-green">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-terminal-red hover:brightness-125 transition-all cursor-pointer" title="Close" />
              <div className="w-3 h-3 rounded-full bg-terminal-amber hover:brightness-125 transition-all cursor-pointer" title="Minimize" />
              <div className="w-3 h-3 rounded-full bg-terminal-green hover:brightness-125 transition-all cursor-pointer" title="Maximize" />
            </div>
            <span className="text-xs text-terminal-green/70 font-mono">
              {identity.handle}@portfolio: ~
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSoundEnabled(!soundEnabled)
              }}
              className={`text-xs font-mono px-2 py-1 rounded transition-all ${
                soundEnabled 
                  ? 'text-terminal-green bg-terminal-green/20' 
                  : 'text-terminal-green/40 hover:text-terminal-green/70'
              }`}
              title={soundEnabled ? 'Sound ON' : 'Sound OFF'}
            >
              {soundEnabled ? '🔊' : '🔇'}
            </button>
          </div>
          
          {/* Terminal content */}
          <div
            ref={terminalRef}
            className="flex-1 p-4 overflow-y-auto font-mono text-sm space-y-1"
          >
            {history.map((item, index) => renderHistoryItem(item, index))}
            
            {/* Current input line */}
            <div className="flex items-start gap-2">
              <span className="text-terminal-cyan shrink-0 prompt-ready">{identity.handle}@portfolio:~$</span>
              <div className="flex-1 relative">
                {/* Command suggestions dropdown */}
                <CommandSuggestions
                  input={currentInput}
                  commands={availableCommands}
                  onSelect={handleSuggestionSelect}
                  visible={showSuggestions}
                />
                <input
                  ref={inputRef}
                  type="text"
                  value={currentInput}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  onFocus={() => currentInput.length > 0 && setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                  className="w-full bg-transparent text-terminal-green outline-none caret-terminal-green"
                  spellCheck={false}
                  autoComplete="off"
                  placeholder="Type a command..."
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer hint */}
        <div className="text-center mt-2 text-xs text-terminal-green/50">
          Type <span className="text-terminal-cyan">help</span> to see available commands | 
          <span className="text-terminal-amber"> Tab</span> to autocomplete | 
          <span className="text-terminal-purple"> ↑↓</span> for history |
          <button 
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="text-terminal-cyan hover:text-terminal-green transition-colors ml-1"
          >
            {soundEnabled ? '🔊 Sound' : '🔇 Sound'}
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default Terminal
