import { useState } from 'react'

const LoginModal = ({ onLogin, onClose }) => {
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const success = onLogin(credentials)
    if (!success) {
      setError('Invalid credentials. Use username: admin, password: password')
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-white max-w-md w-full p-8">
        <div className="flex justify-between items-start mb-6">
          <h3 className="text-2xl font-light text-gray-900 tracking-wide">Admin Login</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl transition-colors duration-200"
          >
            ×
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-light text-gray-700 mb-2">Username</label>
            <input
              type="text"
              value={credentials.username}
              onChange={(e) => setCredentials({...credentials, username: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
              placeholder="Enter username"
            />
          </div>
          
          <div>
            <label className="block text-sm font-light text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900 transition-colors duration-200"
              placeholder="Enter password"
            />
          </div>
          
          {error && (
            <div className="text-sm text-red-600">{error}</div>
          )}
          
          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 bg-gray-900 text-white px-6 py-3 text-sm font-light tracking-wide hover:bg-gray-800 transition-colors duration-200"
            >
              Login
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-300 text-gray-700 px-6 py-3 text-sm font-light tracking-wide hover:border-gray-900 hover:text-gray-900 transition-colors duration-200"
            >
              Cancel
            </button>
          </div>
        </form>
        
        <div className="mt-6 p-4 bg-gray-50 text-sm text-gray-600">
          <p className="font-medium mb-2">Demo Credentials:</p>
          <p>Username: <code className="bg-white px-2 py-1 rounded">admin</code></p>
          <p>Password: <code className="bg-white px-2 py-1 rounded">password</code></p>
        </div>
      </div>
    </div>
  )
}

export default LoginModal
