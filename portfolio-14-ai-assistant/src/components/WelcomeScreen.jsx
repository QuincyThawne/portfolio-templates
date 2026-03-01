import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { welcomeReveal, avatarPop, suggestionReveal, suggestionHover, chipHover } from '../utils/motion'

const WelcomeScreen = ({ onSendMessage }) => {
  const { assistant, suggestions, quickChips } = siteConfig

  return (
    <motion.div 
      className="text-center py-12"
      {...welcomeReveal}
    >
      {/* AI Avatar */}
      <motion.div 
        className="w-16 h-16 rounded-2xl avatar-ai mx-auto flex items-center justify-center mb-6"
        {...avatarPop(0.2)}
      >
        <span className="text-3xl">{assistant.avatar}</span>
      </motion.div>

      <h1 className="text-2xl font-semibold mb-2">
        {assistant.welcomeMessage} <span className="text-ai-accent">{assistant.name}</span>
      </h1>
      <p className="text-ai-muted mb-8">
        {assistant.welcomeSubtitle}
      </p>

      {/* Suggestions */}
      <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
        {suggestions.map((suggestion, i) => (
          <motion.button
            key={suggestion.text}
            className="suggestion-card text-left"
            onClick={() => onSendMessage(suggestion.query)}
            {...suggestionReveal(i)}
            {...suggestionHover}
          >
            <span className="text-2xl mb-2 block">{suggestion.icon}</span>
            <span className="text-sm">{suggestion.text}</span>
          </motion.button>
        ))}
      </div>

      {/* Quick chips */}
      <div className="flex flex-wrap justify-center gap-2 mt-8">
        {quickChips.map((chip) => (
          <motion.button 
            key={chip}
            className="chip"
            onClick={() => onSendMessage(`Tell me about ${chip}`)}
            {...chipHover}
          >
            {chip}
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}

export default WelcomeScreen
