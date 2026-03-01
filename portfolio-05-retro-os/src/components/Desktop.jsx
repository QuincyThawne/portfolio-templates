import { useState } from 'react'
import { motion } from 'framer-motion'
import { desktopIcons } from '../data/portfolio'

const Desktop = ({ onOpenWindow }) => {
  const [selectedIcon, setSelectedIcon] = useState(null)

  const handleIconClick = (iconId) => {
    setSelectedIcon(iconId)
  }

  const handleIconDoubleClick = (iconId) => {
    onOpenWindow(iconId)
  }

  return (
    <div 
      className="absolute inset-0 p-4"
      onClick={() => setSelectedIcon(null)}
    >
      <div className="flex flex-col flex-wrap gap-2 h-full content-start">
        {desktopIcons.map((icon, index) => (
          <motion.div
            key={icon.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className={`desktop-icon ${selectedIcon === icon.id ? 'selected' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              handleIconClick(icon.id)
            }}
            onDoubleClick={() => handleIconDoubleClick(icon.id)}
          >
            <motion.div 
              className="icon-placeholder text-4xl flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {icon.icon}
            </motion.div>
            <span className="text-xs leading-tight block mt-1">
              {icon.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Desktop
