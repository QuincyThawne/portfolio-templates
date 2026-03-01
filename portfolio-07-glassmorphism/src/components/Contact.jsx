import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { siteConfig } from '../data/portfolio.config'
import { GlassCard, MagneticButton, GradientText } from './ui'
import { easings } from '../utils/motion'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { contact, socials } = siteConfig

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('Form submitted:', formData)
    setIsSubmitting(false)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ease: easings.elegant }}
        >
          <motion.span 
            className="text-aurora-pink font-medium mb-4 block"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            {contact.sectionLabel}
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: 60, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.6, ease: easings.elegant }}
            >
              {contact.headline.prefix}{' '}
            </motion.span>
            <motion.span
              className="inline-block"
              initial={{ y: 60, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.6, ease: easings.elegant }}
            >
              <GradientText>{contact.headline.highlight}</GradientText>
            </motion.span>
          </h2>
          <motion.p 
            className="text-white/60 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            {contact.subtitle}
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -30, filter: 'blur(10px)' }}
            animate={isInView ? { opacity: 1, x: 0, filter: 'blur(0px)' } : {}}
            transition={{ delay: 0.2, ease: easings.elegant }}
          >
            <GlassCard variant="strong" className="p-8" hoverable={false}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-white/80 mb-2 text-sm">
                    {contact.form.fields.name.label}
                  </label>
                  <motion.input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 glass rounded-xl bg-white/5 border border-white/10 
                             focus:border-aurora-purple focus:outline-none transition-colors"
                    placeholder={contact.form.fields.name.placeholder}
                    whileFocus={{ scale: 1.01 }}
                  />
                </div>

                <div>
                  <label className="block text-white/80 mb-2 text-sm">
                    {contact.form.fields.email.label}
                  </label>
                  <motion.input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 glass rounded-xl bg-white/5 border border-white/10 
                             focus:border-aurora-purple focus:outline-none transition-colors"
                    placeholder={contact.form.fields.email.placeholder}
                    whileFocus={{ scale: 1.01 }}
                  />
                </div>

                <div>
                  <label className="block text-white/80 mb-2 text-sm">
                    {contact.form.fields.message.label}
                  </label>
                  <motion.textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 glass rounded-xl bg-white/5 border border-white/10 
                             focus:border-aurora-purple focus:outline-none transition-colors resize-none"
                    placeholder={contact.form.fields.message.placeholder}
                    whileFocus={{ scale: 1.01 }}
                  />
                </div>

                <MagneticButton className="w-full">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl font-semibold 
                             bg-gradient-to-r from-aurora-pink to-aurora-purple
                             hover:shadow-[0_0_40px_rgba(196,76,255,0.5)]
                             transition-all duration-300 disabled:opacity-50"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isSubmitting ? 'Sending...' : contact.form.submitText}
                  </motion.button>
                </MagneticButton>
              </form>
            </GlassCard>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 30, filter: 'blur(10px)' }}
            animate={isInView ? { opacity: 1, x: 0, filter: 'blur(0px)' } : {}}
            transition={{ delay: 0.4, ease: easings.elegant }}
          >
            {/* Info card */}
            <GlassCard variant="purple" className="p-8 mb-8" hoverable={false}>
              <h3 className="text-2xl font-bold mb-4">{contact.info.title}</h3>
              <p className="text-white/60 mb-6 leading-relaxed">
                {contact.info.description}
              </p>

              <div className="space-y-4">
                {contact.info.details.map((detail, i) => (
                  <motion.div 
                    key={detail.label}
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <motion.div 
                      className="w-12 h-12 glass rounded-full flex items-center justify-center text-xl"
                      whileHover={{ scale: 1.1, rotate: 10 }}
                    >
                      {detail.icon}
                    </motion.div>
                    <div>
                      <p className="text-white/50 text-sm">{detail.label}</p>
                      <p className="text-white">{detail.value}</p>
                  </div>
                </div>

                </motion.div>
                ))}
              </div>
            </GlassCard>

            {/* Socials */}
            <GlassCard className="p-8" glowOnHover>
              <h3 className="text-lg font-semibold mb-4">Connect With Me</h3>
              <div className="flex gap-4">
                {socials.map((social, i) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    className="w-14 h-14 glass rounded-xl flex items-center justify-center text-2xl
                             hover:bg-white/10 transition-colors"
                    whileHover={{ scale: 1.15, y: -5, rotate: 5 }}
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                    transition={{ delay: 0.7 + i * 0.1, ease: easings.elegant }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
