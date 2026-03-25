import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function UserDetail() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(response => response.json())
      .then(data => setUser(data))
  }, [id])

  if (!user) {
    return (
      <div className="flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Loading user details...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-6">
      <button
        onClick={() => navigate('/')}
        className="mb-8 px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
      >
        ← Back to Dashboard
      </button>
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/50">
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4 shadow-lg">
            {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
          </div>
          <h2 className="text-4xl font-bold text-gray-800 mb-2">{user.name}</h2>
          <p className="text-lg text-gray-600">{user.company.name}</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
            <h3 className="text-2xl font-semibold mb-6 text-blue-700 flex items-center">
              <span className="mr-3">👤</span> Personal Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <span className="text-gray-500 mr-3">🏷️</span>
                <span className="text-gray-700"><strong>Username:</strong> {user.username}</span>
              </div>
              <div className="flex items-center">
                <span className="text-blue-500 mr-3">📧</span>
                <span className="text-gray-700"><strong>Email:</strong> <a href={`mailto:${user.email}`} className="text-blue-600 hover:underline">{user.email}</a></span>
              </div>
              <div className="flex items-center">
                <span className="text-green-500 mr-3">📞</span>
                <span className="text-gray-700"><strong>Phone:</strong> {user.phone}</span>
              </div>
              <div className="flex items-center">
                <span className="text-purple-500 mr-3">🌐</span>
                <span className="text-gray-700"><strong>Website:</strong> <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">{user.website}</a></span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100">
            <h3 className="text-2xl font-semibold mb-6 text-purple-700 flex items-center">
              <span className="mr-3">🏢</span> Company Details
            </h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <span className="text-gray-500 mr-3">🏷️</span>
                <span className="text-gray-700"><strong>Name:</strong> {user.company.name}</span>
              </div>
              <div className="flex items-center">
                <span className="text-orange-500 mr-3">💬</span>
                <span className="text-gray-700"><strong>Catch Phrase:</strong> "{user.company.catchPhrase}"</span>
              </div>
              <div className="flex items-center">
                <span className="text-red-500 mr-3">📝</span>
                <span className="text-gray-700"><strong>BS:</strong> {user.company.bs}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 bg-gradient-to-br from-green-50 to-teal-50 p-6 rounded-2xl border border-green-100">
          <h3 className="text-2xl font-semibold mb-6 text-green-700 flex items-center">
            <span className="mr-3">📍</span> Address
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center">
                <span className="text-gray-500 mr-3">🏠</span>
                <span className="text-gray-700"><strong>Street:</strong> {user.address.street}</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-500 mr-3">📦</span>
                <span className="text-gray-700"><strong>Suite:</strong> {user.address.suite}</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-500 mr-3">🏙️</span>
                <span className="text-gray-700"><strong>City:</strong> {user.address.city}</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center">
                <span className="text-gray-500 mr-3">📮</span>
                <span className="text-gray-700"><strong>Zipcode:</strong> {user.address.zipcode}</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-500 mr-3">📍</span>
                <span className="text-gray-700"><strong>Coordinates:</strong> {user.address.geo.lat}, {user.address.geo.lng}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserDetail