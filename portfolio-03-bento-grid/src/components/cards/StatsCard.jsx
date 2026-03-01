import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const gradients = {
  blue: 'gradient-blue',
  purple: 'gradient-purple',
  pink: 'gradient-pink',
  green: 'gradient-green',
}

const AnimatedNumber = ({ value, duration = 2 }) => {
  const [displayValue, setDisplayValue] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  
  // Extract number from value (e.g., "50+" -> 50)
  const numericValue = parseInt(value.replace(/\D/g, '')) || 0
  const suffix = value.replace(/[0-9]/g, '')

  useEffect(() => {
    if (!isInView) return

    let startTime
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
      
      // Easing function - easeOutQuart
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setDisplayValue(Math.floor(easeOutQuart * numericValue))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, numericValue, duration])

  return (
    <span ref={ref}>
      {displayValue}{suffix}
    </span>
  )
}

const StatsCard = ({ type, value, label, color }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      className={`bento-card h-full p-6 ${gradients[color]} text-white flex flex-col justify-center items-center cursor-pointer relative overflow-hidden group`}
    >
      {/* Shine effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </div>
      
      {/* Floating particles */}
      <motion.div
        animate={{ y: [-10, 10, -10], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 blur-md"
      />
      <motion.div
        animate={{ y: [10, -10, 10], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute bottom-4 left-4 w-6 h-6 rounded-full bg-white/10 blur-md"
      />
      
      <motion.span
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', delay: 0.5 }}
        className="text-4xl font-bold relative z-10"
      >
        <AnimatedNumber value={value} duration={2} />
      </motion.span>
      <span className="text-white/80 text-sm mt-1 relative z-10">{label}</span>
    </motion.div>
  )
}

export default StatsCard
