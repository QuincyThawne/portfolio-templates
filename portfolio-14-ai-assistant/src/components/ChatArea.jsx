import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import Message from './Message'
import WelcomeScreen from './WelcomeScreen'
import TypingIndicator from './TypingIndicator'

const ChatArea = ({ messages, isTyping, onSendMessage }) => {
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  return (
    <div 
      ref={scrollRef}
      className="flex-1 overflow-y-auto px-4 py-6"
    >
      <div className="max-w-3xl mx-auto">
        {messages.length === 0 ? (
          <WelcomeScreen onSendMessage={onSendMessage} />
        ) : (
          <div className="space-y-6">
            {messages.map((message, index) => (
              <Message key={index} message={message} />
            ))}
            
            {isTyping && <TypingIndicator />}
          </div>
        )}
      </div>
    </div>
  )
}

export default ChatArea
