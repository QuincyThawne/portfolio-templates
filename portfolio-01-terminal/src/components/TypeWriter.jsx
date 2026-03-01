import { useState, useEffect } from 'react'

const TypeWriter = ({ text, speed = 20, className = '', onComplete }) => {
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, speed)

      return () => clearTimeout(timeout)
    } else if (onComplete) {
      onComplete()
    }
  }, [currentIndex, text, speed, onComplete])

  return (
    <div className={className}>
      {displayedText}
      {currentIndex < text.length && (
        <span className="animate-blink">▋</span>
      )}
    </div>
  )
}

export default TypeWriter
