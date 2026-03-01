import { motion } from 'framer-motion'
import { experiences } from '../../data/portfolio'

const ExperienceWindow = () => {
  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="p-2 border-b border-os-gray flex items-center gap-2">
        <span className="text-lg">💼</span>
        <span className="font-bold">Work Experience</span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-3">
        <div className="space-y-4">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="sunken p-3"
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-sm">{exp.role}</h3>
                  <p className="text-xs text-os-navy">{exp.company}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono bg-os-navy text-white px-1">
                    {exp.period}
                  </span>
                  <p className="text-xs text-gray-600 mt-1">{exp.location}</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs mb-2">{exp.description}</p>

              {/* Highlights */}
              <ul className="text-xs space-y-1 mb-2">
                {exp.highlights.map((highlight, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + i * 0.05 }}
                    className="flex items-start gap-1"
                  >
                    <span className="text-green-600">✓</span>
                    <span>{highlight}</span>
                  </motion.li>
                ))}
              </ul>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1">
                {exp.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-1 py-0.5 text-xs bg-os-silver border border-os-gray"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Status bar */}
      <div className="px-2 py-1 border-t border-os-gray text-xs flex justify-between">
        <span>{experiences.length} positions</span>
        <span>
          {experiences.reduce((total, exp) => {
            const years = exp.period.includes('Present') 
              ? new Date().getFullYear() - parseInt(exp.period.split(' ')[0])
              : parseInt(exp.period.split(' - ')[1]) - parseInt(exp.period.split(' - ')[0])
            return total + Math.max(1, years)
          }, 0)}+ years total experience
        </span>
      </div>
    </div>
  )
}

export default ExperienceWindow
