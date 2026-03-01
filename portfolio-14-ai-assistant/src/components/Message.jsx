import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { messageReveal } from '../utils/motion'

const Message = ({ message }) => {
  const isUser = message.role === 'user'
  const { assistant } = siteConfig

  // Simple markdown-like rendering
  const renderContent = (content) => {
    // Handle bold text
    let formatted = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    
    // Handle links
    formatted = formatted.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-ai-accent hover:underline">$1</a>')

    // Handle line breaks
    formatted = formatted.replace(/\n/g, '<br />')

    return formatted
  }

  return (
    <motion.div 
      className={`message flex gap-4 ${isUser ? 'flex-row-reverse' : ''}`}
      {...messageReveal}
    >
      {/* Avatar */}
      <div 
        className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center text-sm ${
          isUser ? 'avatar-user' : 'avatar-ai'
        }`}
      >
        {isUser ? '👤' : assistant.avatar}
      </div>

      {/* Message content */}
      <div 
        className={`flex-1 ${isUser ? 'text-right' : ''}`}
      >
        <div 
          className={`inline-block text-left max-w-full ${
            isUser 
              ? 'bg-ai-user rounded-2xl rounded-tr-md px-4 py-3' 
              : 'prose'
          }`}
        >
          {isUser ? (
            <p>{message.content}</p>
          ) : (
            <div 
              dangerouslySetInnerHTML={{ __html: renderContent(message.content) }}
              className="prose"
            />
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default Message
