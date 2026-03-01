import { motion } from 'framer-motion'
import { siteConfig } from '../../data/portfolio.config'
import { panelRevealBottom, itemReveal, hoverSlide } from '../../utils/motion'

const ProjectsView = () => {
  const { projects } = siteConfig
  const { items, totalMissions } = projects

  const completedCount = items.filter(p => p.status === 'COMPLETE').length
  const activeCount = items.filter(p => p.status === 'IN PROGRESS').length

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-mono font-bold text-glow">MISSION LOG</h2>
        <div className="flex items-center gap-4">
          <span className="system-status">
            <div className="led active" />
            <span>COMPLETED:</span>
            <span className="value">{completedCount}</span>
          </span>
          <span className="system-status">
            <div className="led warning" />
            <span>ACTIVE:</span>
            <span className="value">{activeCount}</span>
          </span>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="space-y-4">
        {items.map((project, i) => (
          <motion.div
            key={project.id}
            className="panel p-6 hover:border-ship-glow transition-colors cursor-pointer"
            {...itemReveal(i, 0)}
            {...hoverSlide}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs text-ship-muted">{project.id}</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-mono ${
                    project.status === 'COMPLETE' 
                      ? 'bg-ship-success/20 text-ship-success' 
                      : 'bg-ship-warning/20 text-ship-warning'
                  }`}>
                    {project.status}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-xs font-mono ${
                    project.difficulty === 'HIGH'
                      ? 'bg-ship-danger/20 text-ship-danger'
                      : 'bg-ship-info/20 text-ship-info'
                  }`}>
                    {project.difficulty}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-ship-text">{project.name}</h3>
                <p className="text-ship-muted mt-1">{project.description}</p>
              </div>
              <button className="cockpit-button">
                VIEW DETAILS
              </button>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-ship-muted">TECH STACK:</span>
              <div className="flex gap-2">
                {project.tech.map(tech => (
                  <span key={tech} className="data-display text-xs">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mission Stats */}
      <motion.div 
        className="panel p-4 flex justify-between items-center"
        {...panelRevealBottom(0.5)}
      >
        <span className="font-mono text-sm text-ship-muted">TOTAL MISSIONS LOGGED</span>
        <div className="flex items-center gap-4">
          <span className="font-mono text-2xl text-ship-glow">{totalMissions}</span>
          <button className="cockpit-button">VIEW ALL MISSIONS</button>
        </div>
      </motion.div>
    </div>
  )
}

export default ProjectsView
