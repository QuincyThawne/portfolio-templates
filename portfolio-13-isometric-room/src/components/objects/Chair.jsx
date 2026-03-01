const Chair = ({ onClick }) => {
  return (
    <div className="room-object" onClick={onClick}>
      <span className="tooltip-text">Take a seat</span>
      
      {/* Back rest */}
      <div className="w-14 h-14 bg-gradient-to-br from-room-accent to-red-700 rounded-t-lg mx-auto" />

      {/* Seat */}
      <div className="w-14 h-4 bg-gradient-to-br from-room-accent to-red-700 rounded mx-auto mt-1" />

      {/* Central support */}
      <div className="w-2 h-8 bg-gray-700 mx-auto" />

      {/* Base */}
      <div className="flex justify-center items-center">
        <div className="w-16 h-2 bg-gray-700 rounded-full" />
      </div>

      {/* Wheels */}
      <div className="flex justify-between px-2 -mt-1">
        <div className="w-3 h-3 bg-gray-600 rounded-full" />
        <div className="w-3 h-3 bg-gray-600 rounded-full" />
        <div className="w-3 h-3 bg-gray-600 rounded-full" />
      </div>
    </div>
  )
}

export default Chair
