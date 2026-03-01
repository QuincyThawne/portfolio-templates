const Plant = ({ onClick, size = 'md' }) => {
  const sizes = {
    sm: { pot: 'w-8 h-6', leaf: 'text-2xl' },
    md: { pot: 'w-10 h-8', leaf: 'text-3xl' },
    lg: { pot: 'w-14 h-10', leaf: 'text-5xl' },
  }

  return (
    <div className="room-object" onClick={onClick}>
      <span className="tooltip-text">Say hello</span>
      
      {/* Leaves */}
      <div className={`${sizes[size].leaf} text-center mb-1`}>
        🌿
      </div>

      {/* Pot */}
      <div 
        className={`${sizes[size].pot} bg-gradient-to-br from-orange-600 to-orange-800 rounded-b-lg mx-auto`}
        style={{ borderRadius: '4px 4px 12px 12px' }}
      />
    </div>
  )
}

export default Plant
