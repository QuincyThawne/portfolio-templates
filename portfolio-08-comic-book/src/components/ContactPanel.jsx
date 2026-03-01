import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { siteConfig } from '../data/portfolio.config'
import { ComicPanel, ComicButton, SpeechBubble, PowEffect, ActionText } from './ui'
import { easings, getColorValue } from '../utils/motion'

const ContactPanel = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { contact } = siteConfig

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('Form submitted:', formData)
    setIsSubmitting(false)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="mb-8" ref={ref}>
      <div className="grid md:grid-cols-2 gap-4">
        {/* CTA Panel */}
        <ComicPanel 
          className="p-8 relative overflow-hidden"
          color={getColorValue('red')}
          effect="speedLines"
          delay={0}
          animate={isInView}
        >
          <div className="relative z-10">
            <PowEffect pulse delay={0.2}>
              <ActionText 
                color={getColorValue('yellow')} 
                className="text-4xl md:text-6xl mb-6"
                animate={false}
              >
                {contact.actionWord}
              </ActionText>
            </PowEffect>

            <h2 className="font-comic text-3xl md:text-4xl text-white action-text mb-4">
              {contact.headline}
            </h2>

            <p className="font-body text-lg text-white mb-6">
              {contact.subtitle}
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              {contact.info.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 bg-white/10 p-2 border-2 border-white block"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, ease: easings.smooth }}
                  whileHover={{ x: 10, backgroundColor: 'rgba(255,255,255,0.2)' }}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="font-comic text-sm text-comic-yellow">{item.label}</p>
                    <p className="font-body text-white">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Decoration */}
          <motion.div 
            className="absolute -bottom-8 -right-8 text-8xl opacity-30 pointer-events-none"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          >
            {contact.decoration}
          </motion.div>
        </ComicPanel>

        {/* Form Panel */}
        <ComicPanel 
          className="p-6" 
          color="white"
          delay={0.2}
          animate={isInView}
        >
          <SpeechBubble className="mb-6" delay={isInView ? 0.3 : 0} animate={isInView}>
            <p className="font-comic text-lg">{contact.formPrompt}</p>
          </SpeechBubble>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="font-comic text-sm block mb-1">
                {contact.form.fields.name.label}
              </label>
              <motion.input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-3 border-3 border-comic-black font-body focus:outline-none focus:border-comic-blue transition-colors"
                placeholder={contact.form.fields.name.placeholder}
                whileFocus={{ scale: 1.01 }}
              />
            </div>

            <div>
              <label className="font-comic text-sm block mb-1">
                {contact.form.fields.email.label}
              </label>
              <motion.input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-3 border-3 border-comic-black font-body focus:outline-none focus:border-comic-blue transition-colors"
                placeholder={contact.form.fields.email.placeholder}
                whileFocus={{ scale: 1.01 }}
              />
            </div>

            <div>
              <label className="font-comic text-sm block mb-1">
                {contact.form.fields.message.label}
              </label>
              <motion.textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className="w-full p-3 border-3 border-comic-black font-body focus:outline-none focus:border-comic-blue resize-none transition-colors"
                placeholder={contact.form.fields.message.placeholder}
                whileFocus={{ scale: 1.01 }}
              />
            </div>

            <ComicButton
              type="submit"
              color={getColorValue('yellow')}
              className="w-full py-4 text-xl"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'SENDING...' : contact.form.submitText}
            </ComicButton>
          </form>
        </ComicPanel>
      </div>
    </section>
  )
}

export default ContactPanel
