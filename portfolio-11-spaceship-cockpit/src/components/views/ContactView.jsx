import { motion } from 'framer-motion'
import { useState } from 'react'
import { siteConfig } from '../../data/portfolio.config'
import { panelRevealLeft, panelRevealRight, scaleReveal } from '../../utils/motion'

const ContactView = () => {
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const { contact } = siteConfig
  const { form, channels, availability } = contact

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setSent(true)
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-mono font-bold text-glow">COMMUNICATIONS</h2>

      <div className="grid grid-cols-2 gap-6">
        {/* Contact Form */}
        <motion.div 
          className="panel p-6"
          {...panelRevealLeft()}
        >
          <h3 className="font-mono text-sm text-ship-glow mb-4 flex items-center gap-2">
            <span>📡</span> TRANSMIT MESSAGE
          </h3>

          {sent ? (
            <motion.div 
              className="text-center py-12"
              {...scaleReveal(0)}
            >
              <div className="text-6xl mb-4">✅</div>
              <div className="font-mono text-ship-success text-xl">MESSAGE TRANSMITTED</div>
              <p className="text-ship-muted mt-2">Response ETA: 24-48 hours</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {form.fields.map((field) => (
                <div key={field.name}>
                  <label className="font-mono text-xs text-ship-muted block mb-2">{field.label}</label>
                  {field.type === 'textarea' ? (
                    <textarea
                      name={field.name}
                      placeholder={field.placeholder}
                      rows={field.rows || 4}
                      className="w-full bg-ship-dark border border-ship-border rounded px-4 py-3 text-ship-text focus:border-ship-glow focus:outline-none transition-colors resize-none"
                      required={field.required}
                    />
                  ) : (
                    <input
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      className="w-full bg-ship-dark border border-ship-border rounded px-4 py-3 text-ship-text focus:border-ship-glow focus:outline-none transition-colors"
                      required={field.required}
                    />
                  )}
                </div>
              ))}
              <button 
                type="submit" 
                className="cockpit-button w-full py-3 flex items-center justify-center gap-2"
                disabled={sending}
              >
                {sending ? (
                  <>
                    <span className="animate-spin">⏳</span>
                    TRANSMITTING...
                  </>
                ) : (
                  <>
                    <span>📤</span>
                    SEND TRANSMISSION
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>

        {/* Contact Info */}
        <motion.div 
          className="space-y-4"
          {...panelRevealRight(0.1)}
        >
          <div className="panel p-6">
            <h3 className="font-mono text-sm text-ship-glow mb-4 flex items-center gap-2">
              <span>📍</span> CONTACT CHANNELS
            </h3>
            <div className="space-y-4">
              {channels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3 rounded border border-ship-border hover:border-ship-glow transition-colors group"
                >
                  <span className="text-2xl">{channel.icon}</span>
                  <div>
                    <div className="font-mono text-xs text-ship-muted">{channel.label}</div>
                    <div className="text-ship-text group-hover:text-ship-glow transition-colors">
                      {channel.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="panel p-6">
            <h3 className="font-mono text-sm text-ship-glow mb-4 flex items-center gap-2">
              <span>🕐</span> AVAILABILITY
            </h3>
            <div className="space-y-2">
              {availability.map((item, i) => (
                <div key={i} className="data-display">
                  <div className="font-mono text-sm">{item}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ContactView
