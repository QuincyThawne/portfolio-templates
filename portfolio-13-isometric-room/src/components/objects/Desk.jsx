const Desk = ({ onClick, children }) => {
  return (
    <div 
      className="room-object relative"
      onClick={onClick}
    >
      <span className="tooltip-text">Click to learn about me</span>
      
      {/* Desk top */}
      <div className="w-64 h-24 bg-gradient-to-br from-room-wood to-room-woodDark rounded-lg shadow-xl relative">
        {/* Wood grain pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-2 left-0 right-0 h-px bg-room-woodDark" />
          <div className="absolute top-8 left-0 right-0 h-px bg-room-woodDark" />
          <div className="absolute top-14 left-0 right-0 h-px bg-room-woodDark" />
        </div>

        {/* Items on desk */}
        {children}
      </div>

      {/* Desk legs */}
      <div className="flex justify-between px-4 -mt-1">
        <div className="w-6 h-12 bg-room-woodDark rounded-b" />
        <div className="w-6 h-12 bg-room-woodDark rounded-b" />
      </div>
    </div>
  )
}

export default Desk
