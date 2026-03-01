import { useState, useRef, useEffect } from 'react'
import { terminalCommands, personalInfo } from '../../data/portfolio'

const TerminalWindow = () => {
  const [history, setHistory] = useState([
    { type: 'output', text: `${personalInfo.name.toUpperCase()} OS [Version 95.0.${new Date().getFullYear()}]` },
    { type: 'output', text: '(C) Portfolio Corp. All rights reserved.' },
    { type: 'output', text: '' },
    { type: 'output', text: 'Type "help" for available commands.' },
    { type: 'output', text: '' },
  ])
  const [currentInput, setCurrentInput] = useState('')
  const [commandHistory, setCommandHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [history])

  const processCommand = (cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase()
    const args = trimmedCmd.split(' ')
    const command = args[0]

    // Add command to history
    setCommandHistory(prev => [...prev, cmd])
    setHistoryIndex(-1)

    // Echo the command
    const newHistory = [
      ...history,
      { type: 'input', text: `C:\\PORTFOLIO> ${cmd}` },
    ]

    if (!command) {
      setHistory(newHistory)
      return
    }

    // Process built-in commands
    if (command === 'clear' || command === 'cls') {
      setHistory([])
      return
    }

    if (command === 'help') {
      const helpText = [
        '',
        'Available commands:',
        '-------------------',
        ...Object.keys(terminalCommands).map(c => `  ${c.padEnd(12)} - ${terminalCommands[c].description}`),
        '  clear        - Clear the terminal screen',
        '  help         - Show this help message',
        '',
      ]
      setHistory([
        ...newHistory,
        ...helpText.map(text => ({ type: 'output', text })),
      ])
      return
    }

    if (terminalCommands[command]) {
      const output = terminalCommands[command].output
      const outputLines = Array.isArray(output) ? output : [output]
      setHistory([
        ...newHistory,
        { type: 'output', text: '' },
        ...outputLines.map(text => ({ type: 'output', text })),
        { type: 'output', text: '' },
      ])
      return
    }

    // Easter egg commands
    if (command === 'sudo') {
      setHistory([
        ...newHistory,
        { type: 'output', text: '' },
        { type: 'error', text: 'Nice try! This is Windows, not Linux. 😉' },
        { type: 'output', text: '' },
      ])
      return
    }

    if (command === 'rm' && args.includes('-rf')) {
      setHistory([
        ...newHistory,
        { type: 'output', text: '' },
        { type: 'error', text: 'ERROR: Permission denied. The portfolio is protected! 🛡️' },
        { type: 'output', text: '' },
      ])
      return
    }

    if (command === 'exit' || command === 'quit') {
      setHistory([
        ...newHistory,
        { type: 'output', text: '' },
        { type: 'output', text: 'You cannot escape the portfolio! Close the window instead. 😄' },
        { type: 'output', text: '' },
      ])
      return
    }

    // Unknown command
    setHistory([
      ...newHistory,
      { type: 'output', text: '' },
      { type: 'error', text: `'${command}' is not recognized as an internal or external command.` },
      { type: 'output', text: 'Type "help" for available commands.' },
      { type: 'output', text: '' },
    ])
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      processCommand(currentInput)
      setCurrentInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex
        setHistoryIndex(newIndex)
        setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex] || '')
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex] || '')
      } else {
        setHistoryIndex(-1)
        setCurrentInput('')
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      // Simple autocomplete
      const commands = [...Object.keys(terminalCommands), 'help', 'clear', 'cls']
      const matches = commands.filter(c => c.startsWith(currentInput.toLowerCase()))
      if (matches.length === 1) {
        setCurrentInput(matches[0])
      }
    }
  }

  const focusInput = () => {
    inputRef.current?.focus()
  }

  return (
    <div
      className="h-full flex flex-col bg-black text-green-400 font-mono text-xs cursor-text"
      onClick={focusInput}
    >
      <div
        ref={containerRef}
        className="flex-1 overflow-auto p-2"
        style={{
          textShadow: '0 0 5px rgba(0, 255, 0, 0.5)',
        }}
      >
        {history.map((line, i) => (
          <div
            key={i}
            className={`whitespace-pre-wrap ${
              line.type === 'error' ? 'text-red-500' : ''
            }`}
          >
            {line.text}
          </div>
        ))}

        {/* Current input line */}
        <div className="flex">
          <span>C:\PORTFOLIO&gt;&nbsp;</span>
          <input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-green-400 caret-green-400"
            autoFocus
            spellCheck={false}
          />
          <span className="animate-pulse">█</span>
        </div>
      </div>

      {/* Status bar */}
      <div className="px-2 py-1 bg-os-silver text-black text-xs flex justify-between border-t border-os-gray">
        <span>Ready</span>
        <span>{Object.keys(terminalCommands).length} commands available</span>
      </div>
    </div>
  )
}

export default TerminalWindow
