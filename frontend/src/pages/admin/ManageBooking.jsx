import { useEffect, useState } from 'react'
import AdminSidebar from '../../components/hotels/AdminSidebar.jsx'

const ManageBookings = () => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const token = localStorage.getItem('token')

  const fetchBookings = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/bookings', {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      setBookings(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchBookings() }, [])

  const handleStatus = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:3000/api/bookings/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      })
      if (res.ok) {
        alert(`Booking ${status} successfully`)
        fetchBookings()
      }
    } catch (err) {
      alert('Something went wrong')
    }
  }

  const handleMarkPaid = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/api/bookings/${id}/mark-paid`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.ok) {
        alert('Marked as paid!')
        fetchBookings()
      } else {
        const data = await res.json()
        alert(data.message || 'Failed to mark as paid')
      }
    } catch (err) {
      alert('Something went wrong')
    }
  }

  // ✅ Delete booking
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) return
    try {
      const res = await fetch(`http://localhost:3000/api/bookings/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.ok) {
        alert('Booking deleted!')
        fetchBookings()
      } else {
        const data = await res.json()
        alert(data.message || 'Failed to delete')
      }
    } catch (err) {
      alert('Something went wrong')
    }
  }

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 p-8 bg-gray-50">
        <h1 className="text-3xl font-bold mb-6">Manage Bookings</h1>

        {loading ? (
          <p>Loading...</p>
        ) : bookings.length === 0 ? (
          <p>No bookings found</p>
        ) : (
          <div className="space-y-4">
            {bookings.map(b => (
              <div key={b._id} className="bg-white p-5 rounded-xl shadow flex justify-between items-center">
                <div className="space-y-1">
                  <p className="font-bold text-lg">{b.user?.name || 'Unknown User'}</p>
                  <p className="text-gray-500 text-sm">{b.user?.email}</p>
                  <p>Room Type: <strong>{b.roomType}</strong></p>
                  <p>Check-In: <strong>{new Date(b.checkIn).toLocaleDateString()}</strong></p>
                  <p>Check-Out: <strong>{new Date(b.checkOut).toLocaleDateString()}</strong></p>
                  <p>Payment: <strong>{b.paymentMethod}</strong> —
                    <span className={b.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'}>
                      {' '}{b.paymentStatus}
                    </span>
                  </p>
                  <p>Total: <strong>Rs. {b.totalPrice?.toLocaleString()}</strong></p>
                </div>

                <div className="flex flex-col gap-2 items-end">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    b.status === 'confirmed' ? 'bg-green-100 text-green-700'
                    : b.status === 'cancelled' ? 'bg-red-100 text-red-700'
                    : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {b.status?.toUpperCase()}
                  </span>

                  {/* ✅ Only show confirm if pending */}
                  {b.status !== 'confirmed' && b.status !== 'cancelled' && (
                    <button
                      onClick={() => handleStatus(b._id, 'confirmed')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
                    >
                      ✅ Confirm
                    </button>
                  )}

                  {/* ✅ Only show cancel if not already cancelled */}
                  {b.status !== 'cancelled' && (
                    <button
                      onClick={() => handleStatus(b._id, 'cancelled')}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
                    >
                      ❌ Cancel
                    </button>
                  )}

                  {/* ✅ Only show mark as paid if NOT cancelled and NOT paid */}
                  {b.status !== 'cancelled' && b.paymentStatus !== 'paid' && b.paymentMethod === 'cash' && (
                    <button
                      onClick={() => handleMarkPaid(b._id)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                    >
                      💰 Mark as Paid
                    </button>
                  )}

                  {/* ✅ Show delete button only for cancelled bookings */}
                  {b.status === 'cancelled' && (
                    <button
                      onClick={() => handleDelete(b._id)}
                      className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-sm"
                    >
                      🗑️ Delete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ManageBookings