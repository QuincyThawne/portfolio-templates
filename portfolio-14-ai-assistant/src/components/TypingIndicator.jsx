import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { typingReveal } from '../utils/motion'

const TypingIndicator = () => {
  const { assistant } = siteConfig

  return (
    <motion.div 
      className="flex gap-4"
      {...typingReveal}
    >
      {/* Avatar */}
      <div className="w-8 h-8 rounded-lg avatar-ai flex items-center justify-center text-sm">
        {assistant.avatar}
      </div>

      {/* Typing dots */}
      <div className="flex items-center">
        <div className="typing-indicator">
          <div className="typing-dot" />
          <div className="typing-dot" />
          <div className="typing-dot" />
        </div>
      </div>
    </motion.div>
  )
}

export default TypingIndicator
