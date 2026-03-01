import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const Background = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <>
      {/* Mesh gradient background */}
      <div className="mesh-gradient" />

      {/* Animated orbs */}
      <motion.div
        className="orb orb-pink w-[600px] h-[600px]"
        animate={{
          x: mousePosition.x * 0.5 - 25,
          y: mousePosition.y * 0.5 - 25,
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 30 }}
        style={{ top: '10%', left: '5%' }}
      />

      <motion.div
        className="orb orb-purple w-[500px] h-[500px] animate-float"
        style={{ top: '20%', right: '10%' }}
      />

      <motion.div
        className="orb orb-blue w-[400px] h-[400px] animate-float-delayed"
        style={{ bottom: '20%', left: '20%' }}
      />

      <motion.div
        className="orb orb-cyan w-[300px] h-[300px]"
        animate={{
          x: mousePosition.x * -0.3,
          y: mousePosition.y * -0.3,
        }}
        transition={{ type: 'spring', stiffness: 30, damping: 20 }}
        style={{ bottom: '10%', right: '15%' }}
      />

      {/* Grid overlay */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}
      />
    </>
  )
}

export default Background
