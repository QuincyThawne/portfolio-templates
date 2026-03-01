const Poster = ({ onClick }) => {
  return (
    <div className="room-object" onClick={onClick}>
      <span className="tooltip-text">View my projects</span>
      
      {/* Frame */}
      <div className="w-28 h-36 bg-gray-800 rounded p-2 shadow-xl">
        {/* Poster content */}
        <div className="w-full h-full bg-gradient-to-br from-room-accent via-purple-500 to-room-highlight rounded flex flex-col items-center justify-center text-white">
          <div className="text-3xl mb-2">🚀</div>
          <div className="text-[10px] font-bold text-center px-2">
            PROJECTS
          </div>
          <div className="text-[8px] opacity-80 text-center mt-1">
            Click to explore
          </div>
        </div>
      </div>
    </div>
  )
}

export default Poster
