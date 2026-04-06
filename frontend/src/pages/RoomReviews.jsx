import { useEffect, useState } from 'react'

const RoomReviews = ({ roomId }) => {
  const [reviews, setReviews] = useState([])
  const [avgRating, setAvgRating] = useState(0)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/reviews/room/${roomId}`)
        const data = await res.json()
        setReviews(data.reviews || [])
        setAvgRating(data.avgRating || 0)
        setTotal(data.total || 0)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    if (roomId) fetchReviews()
  }, [roomId])

  if (loading) return <p className="text-gray-400 text-sm">Loading reviews...</p>

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Guest Reviews</h2>

      {/* ✅ Average Rating */}
      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl mb-6 flex items-center gap-4">
        <div className="text-center">
          <p className="text-5xl font-bold text-yellow-500">{avgRating}</p>
          <p className="text-gray-500 text-sm">out of 5</p>
        </div>
        <div>
          <div className="flex gap-1 mb-1">
            {[1, 2, 3, 4, 5].map(star => (
              <span
                key={star}
                className={`text-2xl ${
                  star <= Math.round(avgRating) ? 'text-yellow-400' : 'text-gray-300'
                }`}
              >
                ★
              </span>
            ))}
          </div>
          <p className="text-gray-600 text-sm">{total} review{total !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {/* ✅ No reviews */}
      {reviews.length === 0 && (
        <p className="text-gray-400 text-center py-8">
          No reviews yet. Be the first to review!
        </p>
      )}

      {/* ✅ Reviews List */}
      <div className="space-y-4">
        {reviews.map(review => (
          <div key={review._id} className="bg-white p-5 rounded-xl shadow border border-gray-100">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="font-bold">{review.user?.name}</p>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <span
                      key={star}
                      className={`text-sm ${
                        star <= review.rating ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-gray-400 text-xs">
                {new Date(review.createdAt).toLocaleDateString()}
              </p>
            </div>
            <p className="text-gray-600 text-sm">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RoomReviews