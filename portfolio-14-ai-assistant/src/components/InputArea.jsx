import { useState } from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { inputReveal, sendButtonHover } from '../utils/motion'

const InputArea = ({ onSend }) => {
  const [input, setInput] = useState('')
  const { assistant, inputPlaceholder } = siteConfig

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) {
      onSend(input.trim())
      setInput('')
    }
  }

  return (
    <motion.div 
      className="border-t border-ai-border p-4"
      {...inputReveal}
    >
      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
        <div className="input-container flex items-center gap-3 p-3">
          {/* Attachment button */}
          <button 
            type="button"
            className="p-2 hover:bg-ai-surfaceAlt rounded-lg transition-colors"
          >
            📎
          </button>

          {/* Input */}
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={inputPlaceholder}
            className="flex-1 bg-transparent outline-none text-ai-text placeholder:text-ai-muted"
          />

          {/* Send button */}
          <motion.button 
            type="submit"
            disabled={!input.trim()}
            className={`p-2 rounded-lg transition-all ${
              input.trim() 
                ? 'bg-ai-accent text-white hover:bg-ai-accentLight' 
                : 'bg-ai-surfaceAlt text-ai-muted cursor-not-allowed'
            }`}
            {...(input.trim() ? sendButtonHover : {})}
          >
            ➤
          </motion.button>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-ai-muted mt-2">
          {assistant.disclaimer}
        </p>
      </form>
    </motion.div>
  )
}

export default InputArea
