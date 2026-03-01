import { motion } from 'framer-motion'
import { skills, generateSkillBar } from '../../data/portfolio'

const SkillsWindow = () => {
  // Generate ASCII content from data
  const generateContent = () => {
    let content = `╔════════════════════════════════════╗
║         SKILLS & EXPERTISE         ║
╚════════════════════════════════════╝\n\n`

    skills.forEach((category) => {
      content += `▸ ${category.category}\n`
      category.items.forEach((skill, idx) => {
        const isLast = idx === category.items.length - 1
        const prefix = isLast ? '└─' : '├─'
        const bar = generateSkillBar(skill.level)
        const padding = '.'.repeat(Math.max(0, 18 - skill.name.length))
        content += `  ${prefix} ${skill.name} ${padding} ${bar} ${skill.level}%\n`
      })
      content += '\n'
    })

    content += `────────────────────────────────────────
Last updated: ${new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`

    return content
  }

  return (
    <div className="h-full flex flex-col">
      {/* Menu bar */}
      <div className="menu-bar">
        <span className="menu-item">File</span>
        <span className="menu-item">Edit</span>
        <span className="menu-item">Format</span>
        <span className="menu-item">Help</span>
      </div>

      {/* Text area */}
      <motion.div 
        className="flex-1 sunken m-1 p-1 overflow-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <pre className="font-pixel text-sm whitespace-pre leading-relaxed">
          {generateContent()}
        </pre>
      </motion.div>

      {/* Status bar */}
      <div className="px-2 py-1 border-t border-os-gray text-xs flex justify-between">
        <span>Skills.txt</span>
        <span>{skills.reduce((acc, cat) => acc + cat.items.length, 0)} skills loaded</span>
      </div>
    </div>
  )
}

export default SkillsWindow
