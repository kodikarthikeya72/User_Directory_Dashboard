import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const [users, setUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [sortOrder, setSortOrder] = useState('asc')
  const navigate = useNavigate()

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => setUsers(data))
  }, [])

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    let aValue, bValue
    if (sortBy === 'name') {
      aValue = a.name.toLowerCase()
      bValue = b.name.toLowerCase()
    } else {
      aValue = a.company.name.toLowerCase()
      bValue = b.company.name.toLowerCase()
    }
    if (sortOrder === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
    }
  })

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(field)
      setSortOrder('asc')
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="bg-slate-800/70 p-5 rounded-2xl border border-slate-700 shadow-xl">
          <p className="text-sm text-slate-300">Total Users</p>
          <h2 className="text-3xl font-bold text-white">{users.length}</h2>
        </div>
        <div className="bg-violet-800/70 p-5 rounded-2xl border border-violet-700 shadow-xl">
          <p className="text-sm text-violet-200">Active Search</p>
          <h2 className="text-3xl font-bold text-white">{searchTerm ? 'Yes' : 'No'}</h2>
        </div>
        <div className="bg-blue-800/70 p-5 rounded-2xl border border-blue-700 shadow-xl">
          <p className="text-sm text-blue-200">Sorted by</p>
          <h2 className="text-3xl font-bold text-white">{sortBy}</h2>
        </div>
        <div className="bg-emerald-800/70 p-5 rounded-2xl border border-emerald-700 shadow-xl">
          <p className="text-sm text-emerald-200">Sort order</p>
          <h2 className="text-3xl font-bold text-white">{sortOrder.toUpperCase()}</h2>
        </div>
      </div>

      <div className="mb-10">
        <div className="flex items-center border-4 border-indigo-500 rounded-2xl px-4 py-4 bg-slate-900/70 shadow-lg">
            <input
            type="text"
            placeholder="Search users by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-transparent text-slate-100 placeholder-slate-400 outline-none text-lg"
        />
        <div className="text-slate-400 text-xl ml-2">🔍</div>
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-3 justify-center">
        <button
          onClick={() => handleSort('name')}
          className={`px-5 py-3 rounded-xl font-semibold transition-all duration-200 ${
            sortBy === 'name'
              ? 'bg-gradient-to-r from-indigo-500 to-sky-500 text-white shadow-lg transform scale-105'
              : 'bg-slate-800 text-slate-200 hover:bg-slate-700 shadow-md'
          }`}
        >
          Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
        </button>
        <button
          onClick={() => handleSort('company')}
          className={`px-5 py-3 rounded-xl font-semibold transition-all duration-200 ${
            sortBy === 'company'
              ? 'bg-gradient-to-r from-indigo-500 to-sky-500 text-white shadow-lg transform scale-105'
              : 'bg-slate-800 text-slate-200 hover:bg-slate-700 shadow-md'
          }`}
        >
          Company {sortBy === 'company' && (sortOrder === 'asc' ? '↑' : '↓')}
        </button>
      </div>

      <div className="flex flex-row flex-wrap gap-30">
        {sortedUsers.map(user => {
          const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase()
          return (
            <div
              key={user.id}
              onClick={() => navigate(`/user/${user.id}`)}
              className="w-full max-w-[260px] bg-slate-900/80 p-5 rounded-3xl shadow-[0_16px_32px_rgba(15,23,42,0.4)] hover:shadow-[0_20px_42px_rgba(15,23,42,0.5)] cursor-pointer transition-all duration-300 transform hover:-translate-y-1 border border-slate-700 overflow-hidden"
              style={{ minHeight: '180px' }}
            >
              <div className="flex items-center mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-fuchsia-500 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4 shadow-lg">
                  {initials}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white">{user.name}</h3>
                  <p className="text-sm text-slate-300">{user.company.name}</p>
                </div>
              </div>
              <div className="space-y-2 text-slate-200">
                <div className="flex items-center gap-2">
                  <span>📧</span>
                  <span className="truncate">{user.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>📞</span>
                  <span>{user.phone}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Dashboard