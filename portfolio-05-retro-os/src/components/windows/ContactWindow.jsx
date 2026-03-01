import { useState } from 'react'
import { motion } from 'framer-motion'
import { personalInfo, socialLinks } from '../../data/portfolio'

const ContactWindow = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)
    // Simulate sending
    setTimeout(() => {
      setSending(false)
      setSent(true)
      // Open mail client as fallback
      window.location.href = `mailto:${personalInfo.email}?subject=Contact from Portfolio&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`
    }, 1000)
  }

  const iconMap = {
    github: '💾',
    linkedin: '💼',
    twitter: '🐦',
    email: '📨',
    dribbble: '🎨',
    youtube: '📺'
  }

  return (
    <div className="window-body h-full flex flex-col">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 mb-3 pb-2 border-b border-os-gray"
      >
        <span className="text-3xl">📧</span>
        <div>
          <h2 className="font-bold">Get In Touch</h2>
          <p className="text-xs">{personalInfo.contact?.tagline || "I'd love to hear from you!"}</p>
        </div>
      </motion.div>

      <div className="flex-1 flex gap-2 overflow-hidden">
        {/* Left: Contact info */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="sunken p-2 w-1/2"
        >
          <p className="text-xs font-bold mb-2">📇 Contact Info</p>
          <div className="space-y-2">
            {/* Email */}
            <div className="flex items-center gap-2">
              <span className="text-lg">📨</span>
              <div>
                <p className="text-xs opacity-70">Email</p>
                <a 
                  href={`mailto:${personalInfo.email}`} 
                  className="text-blue-800 underline text-sm hover:text-blue-600"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>

            {/* Location */}
            {personalInfo.location && (
              <div className="flex items-center gap-2">
                <span className="text-lg">📍</span>
                <div>
                  <p className="text-xs opacity-70">Location</p>
                  <p className="text-sm">{personalInfo.location}</p>
                </div>
              </div>
            )}

            {/* Social Links */}
            <div className="mt-3 pt-2 border-t border-os-gray">
              <p className="text-xs font-bold mb-2">🔗 Social Links</p>
              <div className="space-y-1">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                    className="flex items-center gap-2 text-blue-800 hover:text-blue-600 text-sm"
                  >
                    <span>{iconMap[link.platform] || '🔗'}</span>
                    <span className="underline">{link.label || link.platform}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Contact form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="sunken p-2 w-1/2"
        >
          <p className="text-xs font-bold mb-2">✉️ Send a Message</p>
          
          {sent ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="h-full flex flex-col items-center justify-center text-center"
            >
              <span className="text-4xl mb-2">✅</span>
              <p className="font-bold">Message Ready!</p>
              <p className="text-xs">Your email client should open shortly.</p>
              <button 
                className="os-button mt-3 text-xs"
                onClick={() => { setSent(false); setFormData({ name: '', email: '', message: '' }) }}
              >
                Send Another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2">
              <div>
                <label className="text-xs">Name:</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full sunken p-1 text-xs focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="text-xs">Email:</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full sunken p-1 text-xs focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="text-xs">Message:</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full sunken p-1 text-xs focus:outline-none resize-none"
                  rows={4}
                  required
                />
              </div>
              <div className="flex justify-end gap-2">
                <button 
                  type="submit" 
                  className="os-button text-xs"
                  disabled={sending}
                >
                  {sending ? '📤 Sending...' : '📨 Send'}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>

      {/* Status bar */}
      <div className="sunken mt-2 px-2 py-1 text-xs flex justify-between">
        <span>{socialLinks.length} social links</span>
        <span>Available for {personalInfo.availability || 'work'}</span>
      </div>
    </div>
  )
}

export default ContactWindow
