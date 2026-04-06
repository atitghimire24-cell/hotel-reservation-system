import { useEffect, useState } from 'react'
import AdminSidebar from '../../components/hotels/AdminSidebar.jsx'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalRooms: 0,
    totalRevenue: 0,
    pendingBookings: 0,
    totalUsers: 0
  })
  const [avgBookingValue, setAvgBookingValue] = useState(0)

  const token = localStorage.getItem('token')

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const bookingsRes = await fetch('http://localhost:3000/api/bookings', {
          headers: { Authorization: `Bearer ${token}` }
        })
        const bookings = await bookingsRes.json()
        const bookingsArray = Array.isArray(bookings) ? bookings : []

        const roomsRes = await fetch('http://localhost:3000/api/rooms')
        const roomsData = await roomsRes.json()

        const usersRes = await fetch('http://localhost:3000/api/users', {
          headers: { Authorization: `Bearer ${token}` }
        })
        const usersData = await usersRes.json()

        // ✅ Basic stats
        const totalRevenue = bookingsArray
          .filter(b => b.paymentStatus === 'paid')
          .reduce((sum, b) => sum + b.totalPrice, 0)

        const pendingBookings = bookingsArray
          .filter(b => b.status === 'pending').length

        setStats({
          totalBookings: bookingsArray.length,
          totalRooms: roomsData.data?.length || 0,
          totalRevenue,
          pendingBookings,
          totalUsers: Array.isArray(usersData) ? usersData.length : 0
        })

        const paidBookings = bookingsArray.filter(b => b.paymentStatus === 'paid')
        
        const average = paidBookings.length > 0
          ? Math.round(totalRevenue / paidBookings.length)
          : 0

        setAvgBookingValue(average)

      } catch (err) {
        console.error(err)
      }
    }

    fetchStats()
  }, [])

  const cards = [
    { label: 'Total Bookings', value: stats.totalBookings, bg: 'bg-blue-100', text: 'text-blue-700', icon: '📋' },
    { label: 'Total Rooms', value: stats.totalRooms, bg: 'bg-green-100', text: 'text-green-700', icon: '🛏️' },
    { label: 'Total Users', value: stats.totalUsers, bg: 'bg-pink-100', text: 'text-pink-700', icon: '👥' },
    { label: 'Pending', value: stats.pendingBookings, bg: 'bg-yellow-100', text: 'text-yellow-700', icon: '⏳' },
    { label: 'Total Revenue', value: `Rs. ${stats.totalRevenue.toLocaleString()}`, bg: 'bg-purple-100', text: 'text-purple-700', icon: '💰' },
    { label: 'Avg Booking Value', value: `Rs. ${avgBookingValue.toLocaleString()}`, bg: 'bg-orange-100', text: 'text-orange-700', icon: '📊' },
  ]

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 p-8 bg-gray-50">
        <h1 className="text-3xl font-bold mb-8">📊 Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {cards.map(card => (
            <div key={card.label} className={`${card.bg} p-4 rounded-xl shadow`}>
              <div className="text-3xl mb-1">{card.icon}</div>
              <p className="text-gray-600 text-xs">{card.label}</p>
              <p className={`text-xl font-bold ${card.text}`}>{card.value}</p>
            </div>
          ))}
        </div>

        {/* ✅ Average Booking Value Algorithm Display */}
        <div className="bg-white p-8 rounded-xl shadow max-w-2xl">
          <h2 className="text-2xl font-bold mb-6">
            📊 Average Booking Value
          </h2>

          <div className="space-y-4 text-gray-700">
            <div className="bg-gray-50 p-4 rounded-lg">
     
              <p className="font-semibold">
                Total Paid Bookings: <span className="text-blue-600">
                  {stats.totalBookings}
                </span>
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">

              <p className="font-semibold">
                Total Revenue: <span className="text-green-600">
                  Rs. {stats.totalRevenue.toLocaleString()}
                </span>
              </p>
            </div>

          

            <div className="bg-orange-50 border border-orange-200 p-5 rounded-lg text-center">
              
              <p className="text-4xl font-bold text-orange-600">
                Rs. {avgBookingValue.toLocaleString()}
              </p>
              <p className="text-gray-500 text-sm mt-1">Average Booking Value</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default AdminDashboard