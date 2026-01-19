import { useState } from 'react'

const ArtworkManagement = ({ artworks, artists, onAddArtwork, onUpdateArtwork, onDeleteArtwork }) => {
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingArtwork, setEditingArtwork] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    category: 'abstract',
    price: '',
    image: '',
    description: '',
    dimensions: '',
    medium: 'Digital Art',
    year: new Date().getFullYear(),
    status: 'available'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const artworkData = {
      ...formData,
      price: parseFloat(formData.price)
    }
    
    if (editingArtwork) {
      onUpdateArtwork(editingArtwork.id, artworkData)
      setEditingArtwork(null)
    } else {
      onAddArtwork(artworkData)
    }
    
    setFormData({
      title: '',
      artist: '',
      category: 'abstract',
      price: '',
      image: '',
      description: '',
      dimensions: '',
      medium: 'Digital Art',
      year: new Date().getFullYear(),
      status: 'available'
    })
    setShowAddForm(false)
  }

  const handleEdit = (artwork) => {
    setEditingArtwork(artwork)
    setFormData({
      ...artwork,
      price: artwork.price.toString()
    })
    setShowAddForm(true)
  }

  const handleCancel = () => {
    setShowAddForm(false)
    setEditingArtwork(null)
    setFormData({
      title: '',
      artist: '',
      category: 'abstract',
      price: '',
      image: '',
      description: '',
      dimensions: '',
      medium: 'Digital Art',
      year: new Date().getFullYear(),
      status: 'available'
    })
  }

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center mb-16">
          <div>
            <h2 className="text-3xl font-light text-gray-900 mb-4 tracking-wide">Artwork Management</h2>
            <p className="text-gray-600">Manage artwork inventory and details</p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-gray-900 text-white px-6 py-3 text-sm font-light tracking-wide hover:bg-gray-800 transition-colors duration-200"
          >
            Add Artwork
          </button>
        </div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <div className="bg-white p-8 mb-12">
            <h3 className="text-xl font-light text-gray-900 mb-6 tracking-wide">
              {editingArtwork ? 'Edit Artwork' : 'Add New Artwork'}
            </h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">Artist</label>
                <select
                  value={formData.artist}
                  onChange={(e) => setFormData({...formData, artist: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
                  required
                >
                  <option value="">Select Artist</option>
                  {artists.map(artist => (
                    <option key={artist.id} value={artist.name}>{artist.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
                  required
                >
                  <option value="abstract">Abstract</option>
                  <option value="digital">Digital</option>
                  <option value="space">Space</option>
                  <option value="nature">Nature</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">Price ($)</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">Image URL</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({...formData, image: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">Dimensions</label>
                <input
                  type="text"
                  value={formData.dimensions}
                  onChange={(e) => setFormData({...formData, dimensions: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
                  placeholder="e.g., 24x36 inches"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">Medium</label>
                <input
                  type="text"
                  value={formData.medium}
                  onChange={(e) => setFormData({...formData, medium: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">Year</label>
                <input
                  type="number"
                  value={formData.year}
                  onChange={(e) => setFormData({...formData, year: parseInt(e.target.value)})}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
                  required
                >
                  <option value="available">Available</option>
                  <option value="sold">Sold</option>
                  <option value="reserved">Reserved</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-light text-gray-700 mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
                  required
                />
              </div>
              <div className="md:col-span-2 flex gap-4">
                <button
                  type="submit"
                  className="bg-gray-900 text-white px-6 py-3 text-sm font-light tracking-wide hover:bg-gray-800 transition-colors duration-200"
                >
                  {editingArtwork ? 'Update Artwork' : 'Add Artwork'}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="border border-gray-300 text-gray-700 px-6 py-3 text-sm font-light tracking-wide hover:border-gray-900 hover:text-gray-900 transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Artworks List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {artworks.map(artwork => (
            <div key={artwork.id} className="bg-white overflow-hidden">
              <img
                src={artwork.image}
                alt={artwork.title}
                className="w-full h-80 object-cover"
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-light text-gray-900 tracking-wide">{artwork.title}</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(artwork)}
                      className="text-sm text-gray-600 hover:text-gray-900 transition-colors duration-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDeleteArtwork(artwork.id)}
                      className="text-sm text-red-600 hover:text-red-800 transition-colors duration-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mb-2">by {artwork.artist}</p>
                <p className="text-sm font-light text-gray-900 mb-4">${artwork.price.toLocaleString()}</p>
                <div className="space-y-2">
                  <p className="text-xs text-gray-500">
                    <span className="font-medium">Category:</span> {artwork.category}
                  </p>
                  <p className="text-xs text-gray-500">
                    <span className="font-medium">Dimensions:</span> {artwork.dimensions}
                  </p>
                  <p className="text-xs text-gray-500">
                    <span className="font-medium">Medium:</span> {artwork.medium}
                  </p>
                  <p className="text-xs text-gray-500">
                    <span className="font-medium">Year:</span> {artwork.year}
                  </p>
                  <p className="text-xs text-gray-500">
                    <span className="font-medium">Status:</span> 
                    <span className={`ml-1 px-2 py-1 rounded text-xs ${
                      artwork.status === 'available' ? 'bg-green-100 text-green-800' :
                      artwork.status === 'sold' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {artwork.status}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ArtworkManagement
