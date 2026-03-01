import { motion } from 'framer-motion'
import { useState } from 'react'
import { siteConfig } from '../../data/portfolio.config'
import { headerScale, cardReveal, trackReveal, playButtonHover, createStaggerDelay } from '../../utils/motion'

const ContactView = () => {
  const { contact, socials } = siteConfig
  const { form, info, headerEmoji, headerGradient, subtitle, availability } = contact
  
  const [formData, setFormData] = useState(
    form.fields.reduce((acc, field) => ({ ...acc, [field.name]: '' }), {})
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-end gap-6 mb-8">
        <motion.div 
          className={`w-56 h-56 bg-gradient-to-br ${headerGradient} rounded-lg album-shadow flex items-center justify-center text-8xl`}
          {...headerScale}
        >
          {headerEmoji}
        </motion.div>
        <div>
          <p className="text-xs font-bold uppercase">Get in Touch</p>
          <h1 className="text-6xl font-bold mt-2 mb-4">Contact</h1>
          <p className="text-player-muted">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact form */}
        <motion.div
          className="bg-player-card rounded-lg p-6"
          {...cardReveal(0.2)}
        >
          <h2 className="text-xl font-bold mb-4">Send a Message</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {form.fields.map((field) => (
              <div key={field.name}>
                <label className="text-sm text-player-muted block mb-1">{field.label}</label>
                {field.type === 'textarea' ? (
                  <textarea
                    value={formData[field.name]}
                    onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-player-hover border border-player-subtle rounded focus:outline-none focus:border-player-accent resize-none"
                    placeholder={field.placeholder}
                  />
                ) : (
                  <input
                    type={field.type}
                    value={formData[field.name]}
                    onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                    className="w-full px-4 py-3 bg-player-hover border border-player-subtle rounded focus:outline-none focus:border-player-accent"
                    placeholder={field.placeholder}
                  />
                )}
              </div>
            ))}

            <motion.button
              type="submit"
              className="btn-green w-full"
              {...playButtonHover}
            >
              {form.submitLabel}
            </motion.button>
          </form>
        </motion.div>

        {/* Contact info */}
        <motion.div
          className="space-y-4"
          {...cardReveal(0.3)}
        >
          <div className="bg-player-card rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Connect</h2>
            
            <div className="space-y-4">
              {info.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href || '#'}
                  className="flex items-center gap-4 p-3 rounded-md hover-card"
                  {...trackReveal(i + 8)}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="text-sm text-player-muted">{item.label}</p>
                    <p className="font-medium">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-player-accent/20 to-emerald-500/20 rounded-lg p-6">
            <h3 className="font-bold mb-2">🎧 Currently Open For</h3>
            <ul className="text-player-muted space-y-1">
              {availability.map((item, i) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ContactView
