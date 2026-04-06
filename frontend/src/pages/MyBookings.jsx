import { useEffect, useState } from 'react'
import { useAuth } from '../hooks/useauth'

const MyBookings = () => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [editBooking, setEditBooking] = useState(null)
  const [newCheckIn, setNewCheckIn] = useState('')
  const [newCheckOut, setNewCheckOut] = useState('')
  const [reviewBooking, setReviewBooking] = useState(null)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submittedReviews, setSubmittedReviews] = useState([])

  const { user } = useAuth()
  const storedUser = localStorage.getItem('user')
  const currentUser = user || (storedUser ? JSON.parse(storedUser) : null)
  const token = localStorage.getItem('token')

  const fetchBookings = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/bookings/my-bookings', {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      setBookings(Array.isArray(data) ? data : data.data ?? [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return
    try {
      const res = await fetch(`http://localhost:3000/api/bookings/${id}/cancel`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.ok) {
        alert('Booking cancelled successfully')
        fetchBookings()
      } else {
        const data = await res.json()
        alert(data.message || 'Failed to cancel')
      }
    } catch (err) {
      alert('Something went wrong')
    }
  }

  const handleEditClick = (booking) => {
    setEditBooking(booking)
    setNewCheckIn(booking.checkIn.split('T')[0])
    setNewCheckOut(booking.checkOut.split('T')[0])
  }

  const handleEditSubmit = async () => {
    try {
      const res = await fetch(`http://localhost:3000/api/bookings/${editBooking._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ checkIn: newCheckIn, checkOut: newCheckOut })
      })
      if (res.ok) {
        alert('Booking updated successfully')
        setEditBooking(null)
        fetchBookings()
      } else {
        const data = await res.json()
        alert(data.message || 'Failed to update')
      }
    } catch (err) {
      alert('Something went wrong')
    }
  }

  const handleReviewSubmit = async () => {
    if (!comment.trim()) {
      alert('Please write a comment')
      return
    }
    try {
      const res = await fetch('http://localhost:3000/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          roomId: reviewBooking.room?._id,
          bookingId: reviewBooking._id,
          rating,
          comment
        })
      })
      const data = await res.json()
      if (res.ok) {
        alert('Review submitted successfully!')
        setReviewBooking(null)
        setRating(5)
        setComment('')
        setSubmittedReviews([...submittedReviews, reviewBooking._id])
      } else {
        alert(data.message || 'Failed to submit review')
      }
    } catch (err) {
      alert('Something went wrong')
    }
  }

  if (loading) return <p className="text-center mt-10">Loading your bookings...</p>
  if (bookings.length === 0) return <p className="text-center mt-10">You have no bookings yet.</p>

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">My Bookings</h1>

      <div className="space-y-6">
        {bookings.map((booking) => (
          <div key={booking._id} className="bg-white shadow-md rounded-xl p-6 border border-gray-100">

            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-xl font-bold">
                  Room {booking.room?.roomNumber} — {booking.roomType}
                </h2>
                <p className="text-gray-600 text-sm">
                  👤 <strong>{currentUser?.name}</strong>
                </p>
                <p className="text-gray-500 text-sm">
                  Booked on {new Date(booking.createdAt).toLocaleDateString()}
                </p>
              </div>

              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                booking.status === 'confirmed' ? 'bg-green-100 text-green-700'
                : booking.status === 'cancelled' ? 'bg-red-100 text-red-700'
                : 'bg-yellow-100 text-yellow-700'
              }`}>
                {booking.status.toUpperCase()}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
              <p>📅 Check-In: <strong>{new Date(booking.checkIn).toLocaleDateString()}</strong></p>
              <p>📅 Check-Out: <strong>{new Date(booking.checkOut).toLocaleDateString()}</strong></p>
              <p>👥 Guests: <strong>{booking.guests}</strong></p>
              <p>💳 Payment: <strong>{booking.paymentMethod}</strong></p>
              <p>💰 Total: <strong>Rs. {booking.totalPrice?.toLocaleString()}</strong></p>
            </div>

            {/* ✅ Pending — can edit and cancel */}
            {booking.status === 'pending' && (
              <div className="flex gap-3">
                <button
                  onClick={() => handleEditClick(booking)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Edit Dates
                </button>
                <button
                  onClick={() => handleCancel(booking._id)}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  Cancel Booking
                </button>
              </div>
            )}

            {/* ✅ Confirmed */}
            {booking.status === 'confirmed' && (
              <div>
                <p className="text-green-600 text-sm font-medium mb-2">
                  ✅ Booking confirmed — contact hotel to make changes
                </p>

                {/* ✅ Show review button only after checkout date */}
                {new Date() > new Date(booking.checkOut) &&
                  !submittedReviews.includes(booking._id) && (
                  <button
                    onClick={() => setReviewBooking(booking)}
                    className="px-4 py-2 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-600 transition"
                  >
                    ⭐ Leave a Review
                  </button>
                )}

                {submittedReviews.includes(booking._id) && (
                  <p className="text-yellow-600 text-sm font-medium">
                    ⭐ Thank you for your review!
                  </p>
                )}
              </div>
            )}

            {/* ✅ Cancelled */}
            {booking.status === 'cancelled' && (
              <p className="text-red-500 text-sm font-medium">
                ❌ This booking has been cancelled
              </p>
            )}
          </div>
        ))}
      </div>

      {/* ✅ Edit Modal */}
      {editBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 w-full max-w-md shadow-xl">
            <h2 className="text-2xl font-bold mb-6">Edit Booking</h2>
            <div className="space-y-4">
              <div>
                <label className="block mb-1 font-medium">New Check-In</label>
                <input
                  type="date"
                  value={newCheckIn}
                  onChange={e => setNewCheckIn(e.target.value)}
                  className="w-full border p-2 rounded"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">New Check-Out</label>
                <input
                  type="date"
                  value={newCheckOut}
                  onChange={e => setNewCheckOut(e.target.value)}
                  className="w-full border p-2 rounded"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleEditSubmit}
                className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
              >
                Save Changes
              </button>
              <button
                onClick={() => setEditBooking(null)}
                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ✅ Review Modal */}
      {reviewBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 w-full max-w-md shadow-xl">
            <h2 className="text-2xl font-bold mb-2">Leave a Review</h2>
            <p className="text-gray-500 text-sm mb-6">
              Room {reviewBooking.room?.roomNumber} — {reviewBooking.roomType}
            </p>

            {/* ✅ Star Rating */}
            <div className="mb-4">
              <label className="block font-medium mb-2">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className={`text-4xl transition ${
                      star <= rating ? 'text-yellow-400' : 'text-gray-300'
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-1">{rating} out of 5 stars</p>
            </div>

            {/* ✅ Comment */}
            <div className="mb-6">
              <label className="block font-medium mb-2">Your Review</label>
              <textarea
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder="Write your experience..."
                rows={4}
                className="w-full border p-3 rounded-lg resize-none"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleReviewSubmit}
                className="flex-1 bg-yellow-500 text-black font-bold py-2 rounded-lg hover:bg-yellow-600"
              >
                Submit Review
              </button>
              <button
                onClick={() => setReviewBooking(null)}
                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MyBookings