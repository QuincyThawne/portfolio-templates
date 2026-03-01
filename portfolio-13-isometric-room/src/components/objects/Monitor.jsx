const Monitor = ({ onClick }) => {
  return (
    <div className="room-object" onClick={onClick}>
      <span className="tooltip-text">View my experience</span>
      
      {/* Screen */}
      <div className="w-32 h-20 bg-gradient-to-br from-gray-800 to-gray-900 rounded border-2 border-gray-700 relative overflow-hidden">
        {/* Screen content - code lines */}
        <div className="p-2 font-mono text-[8px] text-room-screen leading-relaxed">
          <div className="text-purple-400">const</div>
          <div className="ml-2">developer = {'{'}</div>
          <div className="ml-4 text-yellow-300">skills: [...]</div>
          <div className="ml-2">{'}'};</div>
        </div>

        {/* Screen glare */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      </div>

      {/* Stand */}
      <div className="w-4 h-6 bg-gray-700 mx-auto" />

      {/* Base */}
      <div className="w-12 h-2 bg-gray-700 mx-auto rounded" />
    </div>
  )
}

export default Monitor
