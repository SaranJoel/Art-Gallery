import { useState } from 'react'
import ArtCard from './ArtCard'

const ArtGallery = ({ selectedCategory, setSelectedCategory, artworks }) => {
  const [selectedArt, setSelectedArt] = useState(null)

  const categories = [
    { id: 'all', name: 'All Artworks' },
    { id: 'abstract', name: 'Abstract' },
    { id: 'digital', name: 'Digital' },
    { id: 'space', name: 'Space' },
    { id: 'nature', name: 'Nature' }
  ]

  const filteredArt = selectedCategory === 'all' 
    ? artworks 
    : artworks.filter(art => art.category === selectedCategory)

  return (
    <section id="gallery" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-medium text-slate-900 mb-4 tracking-wide">
            Featured Artworks
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto leading-relaxed font-light">
            Explore our curated collection of digital masterpieces
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 text-sm font-light tracking-wide transition-colors duration-200 ${
                selectedCategory === category.id
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Art Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredArt.map(art => (
            <ArtCard 
              key={art.id} 
              art={art} 
              onClick={() => setSelectedArt(art)}
            />
          ))}
        </div>

        {filteredArt.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500 text-lg">No artworks found in this category.</p>
          </div>
        )}
      </div>

      {/* Art Modal */}
      {selectedArt && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-medium text-slate-900 tracking-wide">{selectedArt.title}</h3>
                <button
                  onClick={() => setSelectedArt(null)}
                  className="text-slate-400 hover:text-slate-600 text-2xl transition-colors duration-200"
                >
                  ×
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <img
                  src={selectedArt.image}
                  alt={selectedArt.title}
                  className="w-full h-96 object-cover"
                />
                <div>
                  <p className="text-sm text-slate-500 mb-2 font-light">by {selectedArt.artist}</p>
                  <p className="text-lg font-light text-slate-900 mb-6 tracking-wide">${selectedArt.price.toLocaleString()}</p>
                  <div className="space-y-4 mb-8">
                    <div>
                      <p className="text-sm font-medium text-slate-700 mb-1">Dimensions</p>
                      <p className="text-sm text-slate-600">{selectedArt.dimensions}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700 mb-1">Medium</p>
                      <p className="text-sm text-slate-600">{selectedArt.medium}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700 mb-1">Year</p>
                      <p className="text-sm text-slate-600">{selectedArt.year}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700 mb-1">Status</p>
                      <span className={`px-2 py-1 rounded text-xs ${
                        selectedArt.status === 'available' ? 'bg-emerald-100 text-emerald-800' :
                        selectedArt.status === 'sold' ? 'bg-red-100 text-red-800' :
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {selectedArt.status}
                      </span>
                    </div>
                  </div>
                  <p className="text-slate-600 mb-8 leading-relaxed">{selectedArt.description}</p>
                  <div className="flex gap-4">
                    {selectedArt.status === 'available' && (
                      <button className="bg-slate-900 text-white px-6 py-3 text-sm font-light tracking-wide hover:bg-slate-800 transition-colors duration-200">
                        Purchase
                      </button>
                    )}
                    <button className="border border-slate-300 text-slate-700 px-6 py-3 text-sm font-light tracking-wide hover:border-slate-900 hover:text-slate-900 transition-colors duration-200">
                      Add to Wishlist
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default ArtGallery
