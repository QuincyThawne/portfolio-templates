const Bookshelf = ({ onClick }) => {
  const books = [
    { color: 'bg-blue-500', width: 'w-4' },
    { color: 'bg-green-500', width: 'w-5' },
    { color: 'bg-yellow-500', width: 'w-3' },
    { color: 'bg-red-500', width: 'w-4' },
    { color: 'bg-purple-500', width: 'w-5' },
    { color: 'bg-pink-500', width: 'w-3' },
  ]

  return (
    <div className="room-object" onClick={onClick}>
      <span className="tooltip-text">Check my skills</span>
      
      <div className="w-32 bg-gradient-to-br from-room-wood to-room-woodDark rounded p-2">
        {/* Top shelf */}
        <div className="flex items-end gap-1 h-10 border-b-2 border-room-woodDark pb-1">
          {books.slice(0, 3).map((book, i) => (
            <div 
              key={i} 
              className={`${book.color} ${book.width} h-8 rounded-sm`}
            />
          ))}
        </div>

        {/* Bottom shelf */}
        <div className="flex items-end gap-1 h-10 pt-1">
          {books.slice(3).map((book, i) => (
            <div 
              key={i} 
              className={`${book.color} ${book.width} h-7 rounded-sm`}
            />
          ))}
          {/* Small plant decoration */}
          <div className="ml-auto text-lg">🌵</div>
        </div>
      </div>
    </div>
  )
}

export default Bookshelf
