const ArtCard = ({ art, onClick }) => {
  return (
    <div 
      className="bg-white overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer group"
      onClick={onClick}
    >
      <div className="relative overflow-hidden">
        <img
          src={art.image}
          alt={art.title}
          className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-white/90 text-slate-900 px-4 py-2 text-sm font-light tracking-wide">
              View Details
            </div>
          </div>
        </div>
        {art.status === 'sold' && (
          <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 text-xs font-light tracking-wide">
            SOLD
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-lg font-medium text-slate-900 mb-2 tracking-wide">
          {art.title}
        </h3>
        <p className="text-sm text-slate-500 mb-4 font-light">by {art.artist}</p>
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-slate-900 tracking-wide">${art.price.toLocaleString()}</span>
          <span className="text-xs text-slate-400 uppercase tracking-wider font-light">
            {art.category}
          </span>
        </div>
      </div>
    </div>
  )
}

export default ArtCard
