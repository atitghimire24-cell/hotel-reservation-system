import { Link, useLocation } from 'react-router-dom'

const AdminSidebar = () => {
  const location = useLocation()

  const links = [
    { to: '/admin/dashboard', label: '📊 Dashboard' },
    { to: '/admin/rooms', label: '🛏️ Manage Rooms' },
    { to: '/admin/bookings', label: '📋 Manage Bookings' },
    { to: '/admin/users', label: '👥 Manage Users' }, 
  ]

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-6 space-y-4 flex flex-col">
      <h2 className="text-2xl font-bold mb-6 text-green-400">🏨 Hotel Admin</h2>
      <nav className="flex flex-col gap-2">
        {links.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className={`p-3 rounded-lg transition ${
              location.pathname === link.to
                ? 'bg-green-600 text-white'
                : 'hover:bg-gray-700'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      
    </div>
  )
}

export default AdminSidebar