import { motion } from 'framer-motion'
import { startMenuConfig, desktopConfig, personalInfo } from '../data/portfolio'

const StartMenu = ({ onClose, onOpenWindow }) => {
  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40"
        onClick={onClose}
      />
      
      {/* Menu */}
      <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="absolute bottom-8 left-0 z-50 window"
        style={{ minWidth: '220px' }}
      >
        {/* User header */}
        <div className="flex items-center gap-3 p-2 bg-gradient-to-r from-os-navy to-blue-500 text-white">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-2xl border border-white/30">
            {personalInfo.avatar}
          </div>
          <div>
            <p className="font-bold text-sm">{personalInfo.name}</p>
            <p className="text-xs text-blue-100">{personalInfo.title}</p>
          </div>
        </div>

        {/* Menu content */}
        <div className="flex">
          {/* Blue sidebar */}
          <div className="w-6 bg-gradient-to-b from-os-navy to-blue-500 flex items-end p-1">
            <span className="text-white text-xs font-bold transform -rotate-90 origin-bottom-left whitespace-nowrap">
              {desktopConfig.osName} {desktopConfig.osVersion}
            </span>
          </div>
          
          {/* Menu items */}
          <div className="flex-1 py-1">
            {/* Portfolio items */}
            <p className="text-xs text-os-gray px-2 mb-1">Portfolio</p>
            {startMenuConfig.pinnedItems.map((item) => (
              <motion.button
                key={item.id}
                className="w-full px-2 py-1 flex items-center gap-2 hover:bg-os-navy hover:text-white text-left"
                onClick={() => onOpenWindow(item.id)}
                whileHover={{ x: 2 }}
              >
                <span className="text-lg w-6">{item.icon}</span>
                <span className="text-sm">{item.label}</span>
              </motion.button>
            ))}
            
            <div className="h-px bg-os-gray mx-2 my-1" />
            
            {/* Accessories */}
            <p className="text-xs text-os-gray px-2 mb-1">Accessories</p>
            {startMenuConfig.accessories.map((item) => (
              <motion.button
                key={item.id}
                className="w-full px-2 py-1 flex items-center gap-2 hover:bg-os-navy hover:text-white text-left"
                onClick={() => onOpenWindow(item.id)}
                whileHover={{ x: 2 }}
              >
                <span className="text-lg w-6">{item.icon}</span>
                <span className="text-sm">{item.label}</span>
              </motion.button>
            ))}

            <div className="h-px bg-os-gray mx-2 my-1" />
            
            {/* Games */}
            <p className="text-xs text-os-gray px-2 mb-1">Games</p>
            {startMenuConfig.games.map((item) => (
              <motion.button
                key={item.id}
                className="w-full px-2 py-1 flex items-center gap-2 hover:bg-os-navy hover:text-white text-left"
                onClick={() => onOpenWindow(item.id)}
                whileHover={{ x: 2 }}
              >
                <span className="text-lg w-6">{item.icon}</span>
                <span className="text-sm">{item.label}</span>
              </motion.button>
            ))}
            
            {/* Shutdown */}
            <div className="h-px bg-os-gray mx-2 my-2" />
            <motion.button 
              className="w-full px-2 py-1 flex items-center gap-2 hover:bg-os-navy hover:text-white text-left"
              whileHover={{ x: 2 }}
            >
              <span className="text-lg w-6">🔌</span>
              <span className="text-sm">Shut Down...</span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </>
  )
}

export default StartMenu
