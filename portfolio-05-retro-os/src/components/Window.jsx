import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import Draggable from 'react-draggable'
import { windowConfigs } from '../data/portfolio'

const Window = ({ id, isActive, zIndex, onClose, onFocus, children }) => {
  const [isMaximized, setIsMaximized] = useState(false)
  const [position, setPosition] = useState({ x: 50 + zIndex * 30, y: 50 + zIndex * 30 })
  const nodeRef = useRef(null)

  const config = windowConfigs[id] || { title: 'Window', icon: '📄', width: 400, height: 300 }

  const handleDoubleClickTitle = () => {
    setIsMaximized(!isMaximized)
  }

  if (isMaximized) {
    return (
      <motion.div
        ref={nodeRef}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="window flex flex-col"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 100 + zIndex,
        }}
        onClick={onFocus}
      >
        <TitleBar 
          title={config.title}
          icon={config.icon}
          isActive={isActive}
          onClose={onClose}
          onMinimize={() => {}}
          onMaximize={() => setIsMaximized(false)}
          onDoubleClick={handleDoubleClickTitle}
          isMaximized={isMaximized}
        />
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </motion.div>
    )
  }

  return (
    <Draggable
      handle=".title-bar"
      nodeRef={nodeRef}
      position={position}
      onDrag={(e, data) => setPosition({ x: data.x, y: data.y })}
      onStart={onFocus}
    >
      <motion.div
        ref={nodeRef}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className={`window flex flex-col ${isActive ? 'window-active' : ''}`}
        style={{
          width: config.width,
          height: config.height,
          zIndex: 100 + zIndex,
        }}
        onClick={onFocus}
      >
        <TitleBar 
          title={config.title}
          icon={config.icon}
          isActive={isActive}
          onClose={onClose}
          onMinimize={() => {}}
          onMaximize={() => setIsMaximized(true)}
          onDoubleClick={handleDoubleClickTitle}
          isMaximized={isMaximized}
        />
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </motion.div>
    </Draggable>
  )
}

const TitleBar = ({ title, icon, isActive, onClose, onMinimize, onMaximize, onDoubleClick, isMaximized }) => {
  return (
    <div 
      className={`title-bar ${isActive ? '' : 'inactive'}`}
      onDoubleClick={onDoubleClick}
    >
      <div className="flex items-center gap-1">
        <span className="text-sm">{icon}</span>
        <span className="text-xs font-bold">{title}</span>
      </div>
      <div className="flex gap-0.5">
        <motion.button 
          className="title-bar-button"
          whileHover={{ brightness: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation()
            onMinimize()
          }}
        >
          ─
        </motion.button>
        <motion.button 
          className="title-bar-button"
          whileHover={{ brightness: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation()
            onMaximize()
          }}
        >
          {isMaximized ? '❐' : '□'}
        </motion.button>
        <motion.button 
          className="title-bar-button close-button"
          whileHover={{ backgroundColor: '#ff0000', color: '#ffffff' }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation()
            onClose()
          }}
        >
          ✕
        </motion.button>
      </div>
    </div>
  )
}

export default Window
