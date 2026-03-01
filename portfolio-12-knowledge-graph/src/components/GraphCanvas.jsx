import { motion } from 'framer-motion'
import { useRef } from 'react'
import { siteConfig, getConnections } from '../data/portfolio.config'
import { nodeReveal, connectionDraw, nodeHover, tooltipReveal } from '../utils/motion'

const GraphCanvas = ({ selectedNode, setSelectedNode, hoveredNode, setHoveredNode }) => {
  const canvasRef = useRef(null)
  const { nodes, typeColors, graphSettings } = siteConfig
  const connections = getConnections(nodes)

  return (
    <div ref={canvasRef} className="w-full h-full relative grid-pattern overflow-hidden">
      {/* SVG for connections */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={graphSettings.connectionGradient[0]} stopOpacity={graphSettings.connectionOpacity} />
            <stop offset="100%" stopColor={graphSettings.connectionGradient[1]} stopOpacity={graphSettings.connectionOpacity} />
          </linearGradient>
        </defs>
        
        {connections.map((conn, i) => {
          const source = nodes.find(n => n.id === conn.source)
          const target = nodes.find(n => n.id === conn.target)
          if (!source || !target) return null

          const isHighlighted = 
            selectedNode?.id === source.id || 
            selectedNode?.id === target.id ||
            hoveredNode === source.id ||
            hoveredNode === target.id

          return (
            <motion.line
              key={`${conn.source}-${conn.target}`}
              x1={source.x}
              y1={source.y}
              x2={target.x}
              y2={target.y}
              stroke={isHighlighted ? typeColors.person : 'url(#lineGradient)'}
              strokeWidth={isHighlighted ? 2 : 1}
              className="connection"
              {...connectionDraw(i)}
            />
          )
        })}
      </svg>

      {/* Nodes */}
      {nodes.map((node, i) => (
        <motion.div
          key={node.id}
          className="node absolute"
          style={{
            left: node.x - node.size / 2,
            top: node.y - node.size / 2,
            width: node.size,
            height: node.size,
          }}
          {...nodeReveal(i)}
          onClick={() => setSelectedNode(node)}
          onMouseEnter={() => setHoveredNode(node.id)}
          onMouseLeave={() => setHoveredNode(null)}
          {...nodeHover}
        >
          {/* Glow effect */}
          <div 
            className="node-glow"
            style={{ 
              background: `radial-gradient(circle, ${typeColors[node.type]}40, transparent)` 
            }}
          />

          {/* Selection ring */}
          {selectedNode?.id === node.id && (
            <svg className="absolute inset-[-8px] w-[calc(100%+16px)] h-[calc(100%+16px)]">
              <circle
                cx="50%"
                cy="50%"
                r={node.size / 2 + 4}
                fill="none"
                stroke={typeColors[node.type]}
                strokeWidth="2"
                className="selection-ring"
              />
            </svg>
          )}

          {/* Node circle */}
          <div 
            className="node-core w-full h-full rounded-full flex items-center justify-center"
            style={{ 
              background: `linear-gradient(135deg, ${typeColors[node.type]}40, ${typeColors[node.type]}20)`,
              border: `2px solid ${typeColors[node.type]}`,
              boxShadow: selectedNode?.id === node.id 
                ? `0 0 20px ${typeColors[node.type]}60` 
                : 'none',
            }}
          >
            <span style={{ fontSize: node.size * 0.45 }}>{node.emoji}</span>
          </div>

          {/* Label */}
          <div 
            className="absolute left-1/2 -translate-x-1/2 text-center whitespace-nowrap"
            style={{ top: node.size + 4 }}
          >
            <span className="text-xs font-medium text-graph-text">{node.label}</span>
          </div>
        </motion.div>
      ))}

      {/* Tooltip on hover */}
      {hoveredNode && (
        <motion.div
          className="tooltip"
          {...tooltipReveal}
          style={{
            left: nodes.find(n => n.id === hoveredNode)?.x + 40,
            top: nodes.find(n => n.id === hoveredNode)?.y - 20,
          }}
        >
          Click to explore
        </motion.div>
      )}
    </div>
  )
}

export default GraphCanvas
