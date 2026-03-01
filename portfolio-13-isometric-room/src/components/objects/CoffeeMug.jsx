const CoffeeMug = () => {
  return (
    <div className="relative">
      {/* Steam */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-white/30 text-xs animate-pulse">
        ~
      </div>

      {/* Mug body */}
      <div className="w-6 h-7 bg-white rounded-b-lg relative">
        {/* Coffee inside */}
        <div className="absolute top-1 left-1 right-1 h-3 bg-amber-800 rounded-t" />

        {/* Handle */}
        <div 
          className="absolute -right-2 top-1 w-2 h-4 border-2 border-white rounded-r-full"
          style={{ borderLeft: 'none' }}
        />
      </div>
    </div>
  )
}

export default CoffeeMug
