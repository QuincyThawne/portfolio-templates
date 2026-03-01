import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig, getBadgeClass } from '../data/portfolio.config'
import { infoPanelVariants, buttonHover } from '../utils/motion'

const InfoPanel = ({ node, onClose }) => {
  const { nodeDetails, typeColors } = siteConfig
  const details = node ? nodeDetails[node.id] : null

  return (
    <AnimatePresence>
      {node && (
        <motion.aside
          className="w-96 border-l border-graph-border bg-graph-bg overflow-y-auto"
          {...infoPanelVariants}
        >
          <div className="p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl"
                  style={{ 
                    background: `linear-gradient(135deg, ${typeColors[node.type]}40, ${typeColors[node.type]}20)`,
                    border: `1px solid ${typeColors[node.type]}`,
                  }}
                >
                  {node.emoji}
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-graph-text">
                    {details?.title || node.label}
                  </h2>
                  <span className={`badge ${getBadgeClass(node.type)}`}>
                    {node.type}
                  </span>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-graph-surface transition-colors text-graph-muted"
              >
                ✕
              </button>
            </div>

            {/* Description */}
            <p className="text-graph-muted mb-6">
              {details?.description || 'Click on connected nodes to explore more.'}
            </p>

            {/* Properties */}
            {details?.properties && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-graph-text mb-3">Properties</h3>
                <div className="space-y-2">
                  {details.properties.map((prop) => (
                    <div 
                      key={prop.label}
                      className="flex justify-between items-center p-3 rounded-lg bg-graph-surface"
                    >
                      <span className="text-sm text-graph-muted">{prop.label}</span>
                      <span className="text-sm text-graph-text font-medium">{prop.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Connections */}
            {details?.connections && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-graph-text mb-3">Connected Nodes</h3>
                <div className="flex flex-wrap gap-2">
                  {details.connections.map((conn) => (
                    <span 
                      key={conn}
                      className="px-3 py-1.5 rounded-full bg-graph-surface border border-graph-border text-sm text-graph-muted hover:border-graph-accent hover:text-graph-accent cursor-pointer transition-colors"
                    >
                      {conn}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            {node.type === 'project' && (
              <div className="flex gap-3">
                <motion.button 
                  className="flex-1 py-2 rounded-lg bg-graph-accent text-white font-medium hover:opacity-90 transition-opacity"
                  {...buttonHover}
                >
                  View Project
                </motion.button>
                <motion.button 
                  className="flex-1 py-2 rounded-lg border border-graph-border text-graph-text hover:border-graph-accent transition-colors"
                  {...buttonHover}
                >
                  Source Code
                </motion.button>
              </div>
            )}

            {node.type === 'contact' && (
              <motion.button 
                className="w-full py-2 rounded-lg bg-graph-accent text-white font-medium hover:opacity-90 transition-opacity"
                {...buttonHover}
              >
                Send Message
              </motion.button>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}

export default InfoPanel
