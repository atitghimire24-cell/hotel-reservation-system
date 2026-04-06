import express from 'express'
import { protect, admin } from '../middleware/authMiddleware.js'
import {
  createReview,
  getRoomReviews,
  getAllReviews,
  deleteReview
} from '../controllers/reviewController.js'

const router = express.Router()

router.post('/', protect, createReview)                 // ✅ user submits review
router.get('/room/:roomId', getRoomReviews)             // ✅ get reviews for a room
router.get('/', protect, admin, getAllReviews)           // ✅ admin sees all reviews
router.delete('/:id', protect, admin, deleteReview)     // ✅ admin deletes review

export default router