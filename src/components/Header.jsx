import { useState } from 'react'

const Header = ({ currentView, setCurrentView, isLoggedIn, onLogin, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center py-6">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-xl font-medium text-slate-900 tracking-wide">Mac Burns Gallery</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-12">
            <button 
              onClick={() => setCurrentView('gallery')}
              className={`text-sm font-light transition-colors duration-200 ${
                currentView === 'gallery' ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Gallery
            </button>
            {isLoggedIn && (
              <>
                <button 
                  onClick={() => setCurrentView('artists')}
                  className={`text-sm font-light transition-colors duration-200 ${
                    currentView === 'artists' ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Artists
                </button>
                <button 
                  onClick={() => setCurrentView('artworks')}
                  className={`text-sm font-light transition-colors duration-200 ${
                    currentView === 'artworks' ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Artworks
                </button>
              </>
            )}
            <button 
              onClick={() => setCurrentView('about')}
              className={`text-sm font-light transition-colors duration-200 ${
                currentView === 'about' ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              About
            </button>
            <button 
              onClick={() => setCurrentView('contact')}
              className={`text-sm font-light transition-colors duration-200 ${
                currentView === 'contact' ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Auth Section */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-slate-600">Admin</span>
                <button
                  onClick={onLogout}
                  className="text-sm text-slate-600 hover:text-slate-900 font-light transition-colors duration-200"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={onLogin}
                className="text-sm text-slate-600 hover:text-slate-900 font-light transition-colors duration-200"
              >
                Admin Login
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none transition-colors duration-200"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-200">
            <div className="px-2 pt-4 pb-6 space-y-3">
              <button 
                onClick={() => { setCurrentView('gallery'); setIsMenuOpen(false) }}
                className={`block text-sm font-light transition-colors duration-200 ${
                  currentView === 'gallery' ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Gallery
              </button>
              {isLoggedIn && (
                <>
                  <button 
                    onClick={() => { setCurrentView('artists'); setIsMenuOpen(false) }}
                    className={`block text-sm font-light transition-colors duration-200 ${
                      currentView === 'artists' ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Artists
                  </button>
                  <button 
                    onClick={() => { setCurrentView('artworks'); setIsMenuOpen(false) }}
                    className={`block text-sm font-light transition-colors duration-200 ${
                      currentView === 'artworks' ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Artworks
                  </button>
                </>
              )}
              <button 
                onClick={() => { setCurrentView('about'); setIsMenuOpen(false) }}
                className={`block text-sm font-light transition-colors duration-200 ${
                  currentView === 'about' ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                About
              </button>
              <button 
                onClick={() => { setCurrentView('contact'); setIsMenuOpen(false) }}
                className={`block text-sm font-light transition-colors duration-200 ${
                  currentView === 'contact' ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Contact
              </button>
              <div className="pt-3 border-t border-slate-200">
                {isLoggedIn ? (
                  <button
                    onClick={() => { onLogout(); setIsMenuOpen(false) }}
                    className="block text-sm text-slate-600 hover:text-slate-900 font-light transition-colors duration-200"
                  >
                    Logout
                  </button>
                ) : (
                  <button
                    onClick={() => { onLogin(); setIsMenuOpen(false) }}
                    className="block text-sm text-slate-600 hover:text-slate-900 font-light transition-colors duration-200"
                  >
                    Admin Login
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
