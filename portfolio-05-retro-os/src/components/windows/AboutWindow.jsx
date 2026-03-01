import { motion } from 'framer-motion'
import { personalInfo, socialLinks } from '../../data/portfolio'

const AboutWindow = () => {
  return (
    <div className="window-body h-full">
      <div className="flex gap-4">
        {/* Avatar */}
        <div className="shrink-0">
          <motion.div 
            className="w-24 h-24 sunken flex items-center justify-center text-6xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 15 }}
          >
            {personalInfo.avatar}
          </motion.div>
        </div>

        {/* Info */}
        <div className="flex-1">
          <motion.h2 
            className="font-bold text-lg mb-1"
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {personalInfo.name}
          </motion.h2>
          <motion.p 
            className="mb-2 text-sm"
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            {personalInfo.title}
          </motion.p>
          
          <div className="sunken p-2 mb-3">
            <p className="text-xs leading-relaxed">
              {personalInfo.bio.paragraphs[0]}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <strong>Location:</strong>
              <br />{personalInfo.location}
            </motion.div>
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              <strong>Experience:</strong>
              <br />{personalInfo.yearsExperience}+ Years
            </motion.div>
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <strong>Specialty:</strong>
              <br />{personalInfo.specialty}
            </motion.div>
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              <strong>Status:</strong>
              <br /><span className="text-green-600">{personalInfo.status}</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Fun facts */}
      <div className="mt-4 sunken p-2">
        <p className="text-xs font-bold mb-2">Fun Facts:</p>
        <ul className="text-xs space-y-1">
          {personalInfo.bio.funFacts.map((fact, i) => (
            <motion.li 
              key={i}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 + i * 0.05 }}
              className="flex items-start gap-2"
            >
              <span>•</span>
              <span>{fact}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Buttons */}
      <div className="flex justify-between items-center mt-4 pt-3 border-t border-os-gray">
        <div className="flex gap-1">
          {socialLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="os-button px-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title={link.name}
            >
              {link.icon}
            </motion.a>
          ))}
        </div>
        <div className="flex gap-2">
          <button className="os-button">View Resume</button>
          <button className="os-button">Contact Me</button>
        </div>
      </div>
    </div>
  )
}

export default AboutWindow
