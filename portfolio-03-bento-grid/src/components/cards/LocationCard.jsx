const LocationCard = () => {
  return (
    <div className="bento-card h-full p-6 flex flex-col justify-center items-center text-center relative overflow-hidden">
      {/* Background map effect */}
      <div className="absolute inset-0 opacity-10 dark:opacity-5">
        <div className="w-full h-full bg-gradient-to-br from-bento-cyan to-bento-accent rounded-full blur-3xl transform scale-150" />
      </div>
      
      <span className="text-4xl mb-2 relative z-10">📍</span>
      <p className="font-medium text-gray-900 dark:text-white relative z-10">
        San Francisco
      </p>
      <p className="text-xs text-gray-500 dark:text-gray-400 relative z-10">
        California, USA
      </p>
    </div>
  )
}

export default LocationCard
