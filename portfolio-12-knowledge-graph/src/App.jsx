import { useState } from 'react'
import Header from './components/Header'
import GraphCanvas from './components/GraphCanvas'
import InfoPanel from './components/InfoPanel'
import Legend from './components/Legend'

const App = () => {
  const [selectedNode, setSelectedNode] = useState(null)
  const [hoveredNode, setHoveredNode] = useState(null)

  return (
    <div className="min-h-screen graph-bg">
      <Header />
      
      <div className="flex h-[calc(100vh-80px)]">
        {/* Main Graph Canvas */}
        <div className="flex-1 relative">
          <GraphCanvas 
            selectedNode={selectedNode}
            setSelectedNode={setSelectedNode}
            hoveredNode={hoveredNode}
            setHoveredNode={setHoveredNode}
          />
          <Legend />
        </div>

        {/* Info Panel */}
        <InfoPanel node={selectedNode} onClose={() => setSelectedNode(null)} />
      </div>
    </div>
  )
}

export default App
