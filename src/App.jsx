import { Routes, Route } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import UserDetail from './components/UserDetail'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-800 text-slate-100">
      <header className="bg-slate-900/80 backdrop-blur-xl border-b border-slate-700 shadow-2xl">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-indigo-300">User Directory Dashboard</h1>
            <p className="text-slate-300 text-sm lg:text-base mt-1">Live user management with search, sorting and profile details.</p>
          </div>
          <div className="rounded-xl bg-slate-800/70 px-4 py-2 text-sm text-slate-200">
            50 users loaded • API: JSONPlaceholder
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/user/:id" element={<UserDetail />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
