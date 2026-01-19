import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ArtGallery from './components/ArtGallery'
import ArtistManagement from './components/ArtistManagement'
import ArtworkManagement from './components/ArtworkManagement'
import LoginModal from './components/LoginModal'
import Footer from './components/Footer'
import About from './components/About'
import Contact from './components/Contact'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [currentView, setCurrentView] = useState('gallery')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [artworks, setArtworks] = useState([])
  const [artists, setArtists] = useState([])

  // Simulate database data
  useEffect(() => {
    // Sample artworks data
    const sampleArtworks = [
      {
        id: 1,
        title: "Digital Dreams",
        artist: "Sarah Chen",
        category: "abstract",
        price: 2500,
        image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&h=600&fit=crop",
        description: "A mesmerizing blend of colors and forms that represent the intersection of technology and human emotion.",
        dimensions: "24x36 inches",
        medium: "Digital Art",
        year: 2024,
        status: "available"
      },
      {
        id: 2,
        title: "Neon Nights",
        artist: "Marcus Rodriguez",
        category: "digital",
        price: 1800,
        image: "https://img.freepik.com/premium-photo/light-painting-stream-neon-lights-is-magical-art-installation_935395-213476.jpg",
        description: "Vibrant neon colors dance across the digital canvas, capturing the energy of urban nightlife.",
        dimensions: "20x30 inches",
        medium: "Digital Art",
        year: 2024,
        status: "available"
      },
      {
        id: 3,
        title: "Cosmic Symphony",
        artist: "Elena Volkov",
        category: "space",
        price: 3200,
        image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=500&h=600&fit=crop",
        description: "An ethereal representation of the cosmos, blending scientific accuracy with artistic interpretation.",
        dimensions: "30x40 inches",
        medium: "Digital Art",
        year: 2024,
        status: "sold"
      },
      {
        id: 4,
        title: "Urban Geometry",
        artist: "David Kim",
        category: "abstract",
        price: 2100,
        image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=500&h=600&fit=crop",
        description: "Geometric patterns inspired by city architecture, exploring the relationship between form and function.",
        dimensions: "18x24 inches",
        medium: "Digital Art",
        year: 2024,
        status: "available"
      },
      {
        id: 5,
        title: "Digital Flora",
        artist: "Aria Patel",
        category: "nature",
        price: 1900,
        image: "https://thumbs.dreamstime.com/b/colorful-abstract-digital-floral-painting-ai-generated-illustration-beautiful-276440574.jpg",
        description: "A digital interpretation of natural forms, merging organic shapes with technological aesthetics.",
        dimensions: "22x28 inches",
        medium: "Digital Art",
        year: 2024,
        status: "available"
      },
      {
        id: 6,
        title: "Cyberpunk Cityscape",
        artist: "Jake Thompson",
        category: "digital",
        price: 2800,
        image: "https://art.ngfiles.com/images/2163000/2163202_thepixeldragon_cyberpunk-city.png?f1635633804",
        description: "A futuristic cityscape that imagines the intersection of technology and urban life.",
        dimensions: "26x34 inches",
        medium: "Digital Art",
        year: 2024,
        status: "available"
      }
    ]

    // Sample artists data
    const sampleArtists = [
      {
        id: 1,
        name: "Sarah Chen",
        email: "sarah.chen@email.com",
        bio: "Contemporary digital artist exploring the intersection of technology and emotion.",
        specialization: "Abstract Digital Art",
        portfolio: "https://sarahchen.art",
        status: "active",
        artworksCount: 12
      },
      {
        id: 2,
        name: "Marcus Rodriguez",
        email: "marcus.rodriguez@email.com",
        bio: "Urban-inspired digital artist capturing the energy of city life.",
        specialization: "Digital Urban Art",
        portfolio: "https://marcusrodriguez.art",
        status: "active",
        artworksCount: 8
      },
      {
        id: 3,
        name: "Elena Volkov",
        email: "elena.volkov@email.com",
        bio: "Space-themed digital artist blending science and art.",
        specialization: "Cosmic Digital Art",
        portfolio: "https://elenavolkov.art",
        status: "active",
        artworksCount: 15
      },
      {
        id: 4,
        name: "David Kim",
        email: "david.kim@email.com",
        bio: "Geometric abstractionist exploring architectural forms.",
        specialization: "Geometric Abstract Art",
        portfolio: "https://davidkim.art",
        status: "active",
        artworksCount: 10
      },
      {
        id: 5,
        name: "Aria Patel",
        email: "aria.patel@email.com",
        bio: "Nature-inspired digital artist creating organic-technological hybrids.",
        specialization: "Digital Nature Art",
        portfolio: "https://ariapatel.art",
        status: "active",
        artworksCount: 7
      },
      {
        id: 6,
        name: "Jake Thompson",
        email: "jake.thompson@email.com",
        bio: "Futuristic digital artist specializing in cyberpunk aesthetics.",
        specialization: "Cyberpunk Digital Art",
        portfolio: "https://jakethompson.art",
        status: "active",
        artworksCount: 9
      }
    ]

    setArtworks(sampleArtworks)
    setArtists(sampleArtists)
  }, [])

  const handleLogin = (credentials) => {
    // Simulate login - in real app, this would be an API call
    if (credentials.username === 'admin' && credentials.password === 'password') {
      setIsLoggedIn(true)
      setShowLoginModal(false)
      return true
    }
    return false
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentView('gallery')
  }

  const addArtwork = (artwork) => {
    const newArtwork = {
      ...artwork,
      id: artworks.length + 1,
      status: 'available'
    }
    setArtworks([...artworks, newArtwork])
  }

  const updateArtwork = (id, updatedArtwork) => {
    setArtworks(artworks.map(art => art.id === id ? { ...art, ...updatedArtwork } : art))
  }

  const deleteArtwork = (id) => {
    setArtworks(artworks.filter(art => art.id !== id))
  }

  const addArtist = (artist) => {
    const newArtist = {
      ...artist,
      id: artists.length + 1,
      status: 'active',
      artworksCount: 0
    }
    setArtists([...artists, newArtist])
  }

  const updateArtist = (id, updatedArtist) => {
    setArtists(artists.map(artist => artist.id === id ? { ...artist, ...updatedArtist } : artist))
  }

  const deleteArtist = (id) => {
    setArtists(artists.filter(artist => artist.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        isLoggedIn={isLoggedIn}
        onLogin={() => setShowLoginModal(true)}
        onLogout={handleLogout}
      />
      
      {currentView === 'gallery' && (
        <>
          <Hero />
          <ArtGallery 
            selectedCategory={selectedCategory} 
            setSelectedCategory={setSelectedCategory}
            artworks={artworks}
          />
        </>
      )}
      
      {currentView === 'artists' && isLoggedIn && (
        <ArtistManagement 
          artists={artists}
          onAddArtist={addArtist}
          onUpdateArtist={updateArtist}
          onDeleteArtist={deleteArtist}
        />
      )}
      
      {currentView === 'artworks' && isLoggedIn && (
        <ArtworkManagement 
          artworks={artworks}
          artists={artists}
          onAddArtwork={addArtwork}
          onUpdateArtwork={updateArtwork}
          onDeleteArtwork={deleteArtwork}
        />
      )}
      
      {currentView === 'about' && (
        <About />
      )}
      
      {currentView === 'contact' && (
        <Contact />
      )}
      
      <Footer />
      
      {showLoginModal && (
        <LoginModal 
          onLogin={handleLogin}
          onClose={() => setShowLoginModal(false)}
        />
      )}
    </div>
  )
}

export default App