import { useEffect, useRef } from 'react'

const ParticleNetwork = ({ opacity = 0.3 }) => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationFrameId
    let particles = []
    
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const particleCount = Math.min(60, Math.floor((window.innerWidth * window.innerHeight) / 20000))
    const connectionDistance = 150
    const mouseRadius = 120

    let mouse = { x: null, y: null }

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.vx = (Math.random() - 0.5) * 0.5
        this.vy = (Math.random() - 0.5) * 0.5
        this.radius = Math.random() * 2 + 1
        this.baseOpacity = Math.random() * 0.5 + 0.3
        this.opacity = this.baseOpacity
        this.pulseOffset = Math.random() * Math.PI * 2
      }

      update(time) {
        // Mouse interaction - gentle repulsion
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x
          const dy = mouse.y - this.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < mouseRadius && dist > 0) {
            const force = (mouseRadius - dist) / mouseRadius
            this.vx -= (dx / dist) * force * 0.015
            this.vy -= (dy / dist) * force * 0.015
          }
        }

        // Apply velocity with friction
        this.vx *= 0.99
        this.vy *= 0.99

        this.x += this.vx
        this.y += this.vy

        // Boundary check with soft bouncing
        if (this.x < 0) {
          this.x = 0
          this.vx *= -0.8
        }
        if (this.x > canvas.width) {
          this.x = canvas.width
          this.vx *= -0.8
        }
        if (this.y < 0) {
          this.y = 0
          this.vy *= -0.8
        }
        if (this.y > canvas.height) {
          this.y = canvas.height
          this.vy *= -0.8
        }

        // Pulsing effect
        this.opacity = this.baseOpacity + Math.sin(time * 0.002 + this.pulseOffset) * 0.2
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 255, 65, ${this.opacity})`
        ctx.fill()
        
        // Glow effect
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius * 2, 0, Math.PI * 2)
        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.radius * 3
        )
        gradient.addColorStop(0, `rgba(0, 255, 65, ${this.opacity * 0.3})`)
        gradient.addColorStop(1, 'rgba(0, 255, 65, 0)')
        ctx.fillStyle = gradient
        ctx.fill()
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    let startTime = Date.now()

    const animate = () => {
      const time = Date.now() - startTime
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < connectionDistance) {
            const lineOpacity = (1 - dist / connectionDistance) * 0.4
            
            // Create gradient line
            const gradient = ctx.createLinearGradient(
              particles[i].x, particles[i].y,
              particles[j].x, particles[j].y
            )
            gradient.addColorStop(0, `rgba(0, 255, 65, ${lineOpacity * particles[i].opacity})`)
            gradient.addColorStop(0.5, `rgba(0, 212, 255, ${lineOpacity * 0.5})`)
            gradient.addColorStop(1, `rgba(0, 255, 65, ${lineOpacity * particles[j].opacity})`)
            
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = gradient
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }

      // Draw connection to mouse
      if (mouse.x !== null && mouse.y !== null) {
        particles.forEach(p => {
          const dx = mouse.x - p.x
          const dy = mouse.y - p.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          
          if (dist < mouseRadius * 1.5) {
            const lineOpacity = (1 - dist / (mouseRadius * 1.5)) * 0.3
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.strokeStyle = `rgba(0, 212, 255, ${lineOpacity})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      }

      // Update and draw particles
      particles.forEach(p => {
        p.update(time)
        p.draw()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    const handleMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    const handleMouseLeave = () => {
      mouse.x = null
      mouse.y = null
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity }}
    />
  )
}

export default ParticleNetwork
