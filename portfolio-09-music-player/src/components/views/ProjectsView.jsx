import { motion } from 'framer-motion'
import { siteConfig } from '../../data/portfolio.config'
import { headerScale, cardReveal, createStaggerDelay } from '../../utils/motion'

const ProjectsView = ({ setCurrentTrack, currentTrack }) => {
  const { projects, identity } = siteConfig
  const { items, headerEmoji, headerGradient, stats } = projects

  const playProject = (project) => {
    setCurrentTrack({
      title: project.title,
      artist: identity.name,
      album: 'Project Collection',
      duration: '4:20',
      progress: 0,
      isPlaying: true,
    })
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
          <p className="text-xs font-bold uppercase">Collection</p>
          <h1 className="text-6xl font-bold mt-2 mb-4">Project Albums</h1>
          <p className="text-player-muted">
            {stats}
          </p>
        </div>
      </div>

      {/* Albums grid */}
      <section>
        <h2 className="text-2xl font-bold mb-6">All Albums</h2>
        <div className="grid grid-cols-2 gap-6">
          {items.map((project, i) => (
            <motion.div
              key={project.id}
              className="bg-player-card rounded-lg overflow-hidden hover-card cursor-pointer group"
              {...cardReveal(createStaggerDelay(i, 0.1))}
              onClick={() => playProject(project)}
            >
              <div className="flex">
                {/* Album art */}
                <div className={`w-40 h-40 bg-gradient-to-br ${project.gradient} flex items-center justify-center text-5xl shrink-0 relative`}>
                  💿
                  
                  {/* Play overlay */}
                  <motion.div
                    className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <div className="w-12 h-12 bg-player-accent rounded-full flex items-center justify-center text-black">
                      ▶
                    </div>
                  </motion.div>
                </div>

                {/* Info */}
                <div className="p-4 flex-1">
                  <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                  <p className="text-sm text-player-muted mb-3">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tech.map((tech) => (
                      <span 
                        key={tech}
                        className="px-2 py-1 bg-player-hover rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs text-player-muted">
                    {project.tracks} tracks
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default ProjectsView
