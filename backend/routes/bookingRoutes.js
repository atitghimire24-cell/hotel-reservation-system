import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';
import {
  createBooking,
  getUserBookings,
  getBookingById,
  cancelBooking,
  updateBooking,
  getAllBookings,
  markAsPaid,
  verifyEsewaPayment,
  deleteBooking  // ✅ ADD THIS
} from '../controllers/bookingController.js';

const router = express.Router();

// Create booking & get all bookings (admin)
router.route('/')
  .post(protect, createBooking)
  .get(protect, admin, getAllBookings);

router.post('/verify-payment', protect, verifyEsewaPayment)

// Get user's bookings
router.get('/my-bookings', protect, getUserBookings);
router.put('/:id/mark-paid', protect, admin, markAsPaid)

// Get single booking & update & delete booking
router.route('/:id')
  .get(protect, getBookingById)
  .put(protect, updateBooking)
  .delete(protect, admin, deleteBooking)  // ✅ ADD THIS

// Cancel a booking
router.put('/:id/cancel', protect, cancelBooking);

export default router;