import { useState } from 'react'
import Sidebar from './components/Sidebar'
import ChatArea from './components/ChatArea'
import InputArea from './components/InputArea'
import { generateResponse } from './data/portfolio.config'

const App = () => {
  const [messages, setMessages] = useState([])
  const [isTyping, setIsTyping] = useState(false)

  const handleSendMessage = async (text) => {
    // Add user message
    const userMessage = { role: 'user', content: text }
    setMessages(prev => [...prev, userMessage])

    // Simulate AI typing
    setIsTyping(true)

    // Generate response based on query
    setTimeout(() => {
      const response = generateResponse(text)
      setMessages(prev => [...prev, { role: 'assistant', content: response }])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }

  return (
    <div className="flex h-screen">
      <Sidebar />
      
      <main className="flex-1 flex flex-col">
        <ChatArea 
          messages={messages} 
          isTyping={isTyping}
          onSendMessage={handleSendMessage}
        />
        <InputArea onSend={handleSendMessage} />
      </main>
    </div>
  )
}

export default App
