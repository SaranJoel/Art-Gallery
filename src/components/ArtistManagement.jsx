import { useState } from 'react'

const ArtistManagement = ({ artists, onAddArtist, onUpdateArtist, onDeleteArtist }) => {
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingArtist, setEditingArtist] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: '',
    specialization: '',
    portfolio: '',
    status: 'active'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingArtist) {
      onUpdateArtist(editingArtist.id, formData)
      setEditingArtist(null)
    } else {
      onAddArtist(formData)
    }
    setFormData({
      name: '',
      email: '',
      bio: '',
      specialization: '',
      portfolio: '',
      status: 'active'
    })
    setShowAddForm(false)
  }

  const handleEdit = (artist) => {
    setEditingArtist(artist)
    setFormData(artist)
    setShowAddForm(true)
  }

  const handleCancel = () => {
    setShowAddForm(false)
    setEditingArtist(null)
    setFormData({
      name: '',
      email: '',
      bio: '',
      specialization: '',
      portfolio: '',
      status: 'active'
    })
  }

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center mb-16">
          <div>
            <h2 className="text-3xl font-light text-gray-900 mb-4 tracking-wide">Artist Management</h2>
            <p className="text-gray-600">Manage artist profiles and information</p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-gray-900 text-white px-6 py-3 text-sm font-light tracking-wide hover:bg-gray-800 transition-colors duration-200"
          >
            Add Artist
          </button>
        </div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <div className="bg-white p-8 mb-12">
            <h3 className="text-xl font-light text-gray-900 mb-6 tracking-wide">
              {editingArtist ? 'Edit Artist' : 'Add New Artist'}
            </h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-light text-gray-700 mb-2">Bio</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">Specialization</label>
                <input
                  type="text"
                  value={formData.specialization}
                  onChange={(e) => setFormData({...formData, specialization: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">Portfolio URL</label>
                <input
                  type="url"
                  value={formData.portfolio}
                  onChange={(e) => setFormData({...formData, portfolio: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
                  required
                />
              </div>
              <div className="md:col-span-2 flex gap-4">
                <button
                  type="submit"
                  className="bg-gray-900 text-white px-6 py-3 text-sm font-light tracking-wide hover:bg-gray-800 transition-colors duration-200"
                >
                  {editingArtist ? 'Update Artist' : 'Add Artist'}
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

        {/* Artists List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {artists.map(artist => (
            <div key={artist.id} className="bg-white p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-light text-gray-900 tracking-wide">{artist.name}</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(artist)}
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors duration-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDeleteArtist(artist.id)}
                    className="text-sm text-red-600 hover:text-red-800 transition-colors duration-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-2">{artist.email}</p>
              <p className="text-sm text-gray-600 mb-4">{artist.bio}</p>
              <div className="space-y-2">
                <p className="text-xs text-gray-500">
                  <span className="font-medium">Specialization:</span> {artist.specialization}
                </p>
                <p className="text-xs text-gray-500">
                  <span className="font-medium">Portfolio:</span> 
                  <a href={artist.portfolio} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 ml-1">
                    View Portfolio
                  </a>
                </p>
                <p className="text-xs text-gray-500">
                  <span className="font-medium">Artworks:</span> {artist.artworksCount}
                </p>
                <p className="text-xs text-gray-500">
                  <span className="font-medium">Status:</span> 
                  <span className={`ml-1 px-2 py-1 rounded text-xs ${
                    artist.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {artist.status}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ArtistManagement
