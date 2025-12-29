import { Link, useLocation } from 'react-router-dom'

const Layout = ({ children }) => {
  const location = useLocation()
  
  const isActive = (path) => {
    return location.pathname === path ? 'bg-blue-700' : 'hover:bg-blue-700'
  }
  
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-2xl">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="bg-white p-2 rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-200">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">Student Task Manager</h1>
                <p className="text-blue-100 text-sm">Organize • Prioritize • Succeed</p>
              </div>
            </Link>
            
            <nav className="flex flex-wrap gap-2">
              <Link 
                to="/" 
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive('/')}`}
              >
                📋 All Tasks
              </Link>
              <Link 
                to="/add" 
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive('/add')}`}
              >
                ➕ Add Task
              </Link>
            </nav>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      
      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="container mx-auto px-4 py-6 text-center">
          <p className="text-gray-600">
            Built with ❤️ using React, Tailwind CSS, and Express
          </p>
          <p className="text-sm text-gray-500 mt-1">
            © 2025 Student Task Manager. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Layout
