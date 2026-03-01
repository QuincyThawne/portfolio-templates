import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { quotes } from '../../data/portfolio'

const QuoteCard = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  
  useEffect(() => {
    if (quotes.length <= 1) return
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % quotes.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [])
  
  const currentQuote = quotes[currentIndex]
  
  return (
    <div className="bento-card h-full p-6 flex flex-col justify-center bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Ambient glow */}
      <motion.div
        animate={{ 
          opacity: [0.03, 0.08, 0.03],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-blue-500 blur-3xl"
      />
      
      {/* Quote mark */}
      <motion.span 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl mb-2 text-white/30"
      >
        "
      </motion.span>
      
      {/* Quote text with animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-white/90 text-sm italic leading-relaxed">
            {currentQuote.text}
          </p>
          <span className="text-white/50 text-xs mt-2 block">
            — {currentQuote.author}
          </span>
        </motion.div>
      </AnimatePresence>
      
      {/* Quote indicators */}
      {quotes.length > 1 && (
        <div className="flex gap-1 mt-4">
          {quotes.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                i === currentIndex ? 'bg-white/60' : 'bg-white/20'
              }`}
              whileHover={{ scale: 1.3 }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default QuoteCard
