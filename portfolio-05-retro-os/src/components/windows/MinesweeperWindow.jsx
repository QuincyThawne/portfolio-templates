import { useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'

const GRID_SIZE = 9
const MINE_COUNT = 10

const generateGrid = () => {
  // Create empty grid
  const grid = Array(GRID_SIZE).fill(null).map(() =>
    Array(GRID_SIZE).fill(null).map(() => ({
      isMine: false,
      isRevealed: false,
      isFlagged: false,
      adjacentMines: 0,
    }))
  )

  // Place mines
  let minesPlaced = 0
  while (minesPlaced < MINE_COUNT) {
    const row = Math.floor(Math.random() * GRID_SIZE)
    const col = Math.floor(Math.random() * GRID_SIZE)
    if (!grid[row][col].isMine) {
      grid[row][col].isMine = true
      minesPlaced++
    }
  }

  // Calculate adjacent mines
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (!grid[row][col].isMine) {
        let count = 0
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const newRow = row + dr
            const newCol = col + dc
            if (
              newRow >= 0 && newRow < GRID_SIZE &&
              newCol >= 0 && newCol < GRID_SIZE &&
              grid[newRow][newCol].isMine
            ) {
              count++
            }
          }
        }
        grid[row][col].adjacentMines = count
      }
    }
  }

  return grid
}

const MinesweeperWindow = () => {
  const [grid, setGrid] = useState(generateGrid)
  const [gameState, setGameState] = useState('playing') // 'playing', 'won', 'lost'
  const [timer, setTimer] = useState(0)
  const [flagCount, setFlagCount] = useState(0)
  const [isFirstClick, setIsFirstClick] = useState(true)

  useEffect(() => {
    if (gameState === 'playing' && !isFirstClick) {
      const interval = setInterval(() => {
        setTimer(t => Math.min(t + 1, 999))
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [gameState, isFirstClick])

  const resetGame = () => {
    setGrid(generateGrid())
    setGameState('playing')
    setTimer(0)
    setFlagCount(0)
    setIsFirstClick(true)
  }

  const revealCell = useCallback((row, col, currentGrid) => {
    if (
      row < 0 || row >= GRID_SIZE ||
      col < 0 || col >= GRID_SIZE ||
      currentGrid[row][col].isRevealed ||
      currentGrid[row][col].isFlagged
    ) {
      return currentGrid
    }

    const newGrid = currentGrid.map(r => r.map(c => ({ ...c })))
    newGrid[row][col].isRevealed = true

    if (newGrid[row][col].adjacentMines === 0 && !newGrid[row][col].isMine) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr !== 0 || dc !== 0) {
            const result = revealCell(row + dr, col + dc, newGrid)
            for (let r = 0; r < GRID_SIZE; r++) {
              for (let c = 0; c < GRID_SIZE; c++) {
                newGrid[r][c] = result[r][c]
              }
            }
          }
        }
      }
    }

    return newGrid
  }, [])

  const handleClick = (row, col) => {
    if (gameState !== 'playing' || grid[row][col].isRevealed || grid[row][col].isFlagged) {
      return
    }

    setIsFirstClick(false)

    if (grid[row][col].isMine) {
      // Game over - reveal all mines
      const newGrid = grid.map(r => r.map(c => ({
        ...c,
        isRevealed: c.isMine ? true : c.isRevealed,
      })))
      setGrid(newGrid)
      setGameState('lost')
      return
    }

    const newGrid = revealCell(row, col, grid)
    setGrid(newGrid)

    // Check for win
    const unrevealedSafe = newGrid.flat().filter(c => !c.isRevealed && !c.isMine).length
    if (unrevealedSafe === 0) {
      setGameState('won')
    }
  }

  const handleRightClick = (e, row, col) => {
    e.preventDefault()
    if (gameState !== 'playing' || grid[row][col].isRevealed) {
      return
    }

    const newGrid = grid.map(r => r.map(c => ({ ...c })))
    newGrid[row][col].isFlagged = !newGrid[row][col].isFlagged
    setGrid(newGrid)
    setFlagCount(prev => newGrid[row][col].isFlagged ? prev + 1 : prev - 1)
  }

  const getCellContent = (cell) => {
    if (cell.isFlagged && !cell.isRevealed) return '🚩'
    if (!cell.isRevealed) return ''
    if (cell.isMine) return '💣'
    if (cell.adjacentMines === 0) return ''
    return cell.adjacentMines
  }

  const getCellColor = (count) => {
    const colors = ['', 'text-blue-600', 'text-green-600', 'text-red-600', 'text-purple-600', 'text-amber-600', 'text-cyan-600', 'text-black', 'text-gray-500']
    return colors[count] || ''
  }

  const faceEmoji = gameState === 'won' ? '😎' : gameState === 'lost' ? '😵' : '🙂'

  return (
    <div className="h-full flex flex-col">
      {/* Menu bar */}
      <div className="flex text-xs border-b border-os-gray">
        <button className="px-2 py-1 hover:bg-os-navy hover:text-white" onClick={resetGame}>Game</button>
        <span className="px-2 py-1 text-gray-500">Help</span>
      </div>

      {/* Game area */}
      <div className="flex-1 flex flex-col items-center justify-center p-2 bg-os-silver">
        {/* Score panel */}
        <div className="flex items-center justify-between w-full max-w-xs p-2 mb-2 sunken bg-os-gray">
          <div className="font-mono text-red-600 bg-black px-1" style={{ fontFamily: 'monospace' }}>
            {String(Math.max(0, MINE_COUNT - flagCount)).padStart(3, '0')}
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={resetGame}
            className="w-8 h-8 flex items-center justify-center raised active:sunken text-lg"
          >
            {faceEmoji}
          </motion.button>
          <div className="font-mono text-red-600 bg-black px-1" style={{ fontFamily: 'monospace' }}>
            {String(timer).padStart(3, '0')}
          </div>
        </div>

        {/* Grid */}
        <div className="sunken p-1" style={{ backgroundColor: '#c0c0c0' }}>
          {grid.map((row, rowIndex) => (
            <div key={rowIndex} className="flex">
              {row.map((cell, colIndex) => (
                <motion.button
                  key={colIndex}
                  whileHover={!cell.isRevealed && gameState === 'playing' ? { scale: 0.95 } : {}}
                  className={`w-5 h-5 text-xs font-bold flex items-center justify-center border ${
                    cell.isRevealed
                      ? 'bg-os-silver border-os-gray'
                      : 'raised'
                  } ${getCellColor(cell.adjacentMines)} ${
                    cell.isRevealed && cell.isMine ? 'bg-red-400' : ''
                  }`}
                  onClick={() => handleClick(rowIndex, colIndex)}
                  onContextMenu={(e) => handleRightClick(e, rowIndex, colIndex)}
                  disabled={gameState !== 'playing'}
                >
                  {getCellContent(cell)}
                </motion.button>
              ))}
            </div>
          ))}
        </div>

        {/* Game result */}
        {gameState !== 'playing' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-2 px-3 py-1 font-bold ${
              gameState === 'won' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
            }`}
          >
            {gameState === 'won' ? '🎉 You Win!' : '💥 Game Over!'}
          </motion.div>
        )}
      </div>

      {/* Status bar */}
      <div className="px-2 py-1 border-t border-os-gray text-xs flex justify-between">
        <span>{MINE_COUNT} mines</span>
        <span>Right-click to flag</span>
      </div>
    </div>
  )
}

export default MinesweeperWindow
