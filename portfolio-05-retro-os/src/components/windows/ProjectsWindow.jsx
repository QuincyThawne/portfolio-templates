import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../../data/portfolio'

const ProjectsWindow = () => {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [viewMode, setViewMode] = useState('list') // 'list' or 'details'

  const selectedProject = selectedIndex !== null ? projects[selectedIndex] : null

  return (
    <div className="h-full flex flex-col">
      {/* Menu bar */}
      <div className="menu-bar">
        <span className="menu-item">File</span>
        <span className="menu-item">Edit</span>
        <span className="menu-item">View</span>
        <span className="menu-item">Help</span>
      </div>

      {/* Toolbar */}
      <div className="flex gap-2 p-1 border-b border-os-gray">
        <button 
          className="os-button text-xs"
          onClick={() => selectedProject?.link && window.open(selectedProject.link, '_blank')}
        >
          🔗 Open
        </button>
        <button 
          className="os-button text-xs"
          onClick={() => setViewMode(viewMode === 'list' ? 'details' : 'list')}
        >
          {viewMode === 'list' ? '📋 Details' : '📄 List'}
        </button>
        <button 
          className="os-button text-xs"
          onClick={() => selectedProject?.github && window.open(selectedProject.github, '_blank')}
        >
          💾 GitHub
        </button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* File list */}
        <div className={`sunken m-1 overflow-auto ${viewMode === 'details' ? 'w-1/2' : 'flex-1'}`}>
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-os-silver border-b border-os-gray sticky top-0">
                <th className="text-left p-1">Name</th>
                <th className="text-left p-1">Type</th>
                {viewMode === 'list' && (
                  <>
                    <th className="text-left p-1">Tech</th>
                    <th className="text-left p-1">Year</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {projects.map((project, i) => (
                <motion.tr
                  key={project.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`cursor-pointer ${
                    selectedIndex === i ? 'bg-os-navy text-white' : 'hover:bg-os-silver/50'
                  }`}
                  onClick={() => setSelectedIndex(i)}
                  onDoubleClick={() => project.link && window.open(project.link, '_blank')}
                >
                  <td className="p-1 flex items-center gap-1">
                    <span>{project.icon}</span>
                    {project.title}
                  </td>
                  <td className="p-1">{project.type}</td>
                  {viewMode === 'list' && (
                    <>
                      <td className="p-1">{project.tech.slice(0, 2).join(', ')}</td>
                      <td className="p-1">{project.year}</td>
                    </>
                  )}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Details pane */}
        {viewMode === 'details' && selectedProject && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-1/2 sunken m-1 p-2 overflow-auto"
          >
            <div className="text-center mb-3">
              <span className="text-4xl">{selectedProject.icon}</span>
              <h3 className="font-bold mt-1">{selectedProject.title}</h3>
              <p className="text-xs text-gray-600">{selectedProject.type}</p>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <p className="font-bold">Description:</p>
                <p>{selectedProject.description}</p>
              </div>

              <div>
                <p className="font-bold">Technologies:</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedProject.tech.map(tech => (
                    <span key={tech} className="px-1 bg-os-silver border border-os-gray">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.features && (
                <div>
                  <p className="font-bold">Features:</p>
                  <ul className="list-disc list-inside">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex gap-2 mt-3">
                {selectedProject.link && (
                  <button
                    className="os-button text-xs flex-1"
                    onClick={() => window.open(selectedProject.link, '_blank')}
                  >
                    🌐 Visit Site
                  </button>
                )}
                {selectedProject.github && (
                  <button
                    className="os-button text-xs flex-1"
                    onClick={() => window.open(selectedProject.github, '_blank')}
                  >
                    💾 View Code
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Status bar */}
      <div className="sunken mx-1 mb-1 px-2 py-1 text-xs flex justify-between">
        <span>
          {selectedIndex !== null 
            ? `Selected: ${projects[selectedIndex].title}` 
            : `${projects.length} project(s)`
          }
        </span>
        <span>
          {projects.reduce((acc, p) => acc.add(p.type), new Set()).size} categories
        </span>
      </div>
    </div>
  )
}

export default ProjectsWindow
