import Review from '../models/Review.js'
import Booking from '../models/Booking.js'

// CREATE REVIEW
export const createReview = async (req, res) => {
  try {
    const { roomId, bookingId, rating, comment } = req.body

    // ✅ Check booking exists and belongs to user
    const booking = await Booking.findById(bookingId)
    if (!booking) return res.status(404).json({ message: 'Booking not found' })

    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    // ✅ Check checkout date has passed
    const today = new Date()
    const checkOut = new Date(booking.checkOut)
    if (today < checkOut) {
      return res.status(400).json({ message: 'You can only review after checkout' })
    }

    // ✅ Check if already reviewed
    const existingReview = await Review.findOne({
      user: req.user.id,
      booking: bookingId
    })
    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this booking' })
    }

    // ✅ Create review
    const review = await Review.create({
      user: req.user.id,
      room: roomId,
      booking: bookingId,
      rating,
      comment
    })

    res.status(201).json({ message: 'Review submitted successfully', review })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// GET REVIEWS FOR A ROOM
export const getRoomReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ room: req.params.roomId })
      .populate('user', 'name')
      .sort('-createdAt')

    // ✅ Calculate average rating
    const avgRating = reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : 0

    res.json({ reviews, avgRating, total: reviews.length })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// GET ALL REVIEWS — admin
export const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate('user', 'name email')
      .populate('room', 'roomNumber type')
      .sort('-createdAt')

    res.json(reviews)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// DELETE REVIEW — admin
export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id)
    if (!review) return res.status(404).json({ message: 'Review not found' })
    res.json({ message: 'Review deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}