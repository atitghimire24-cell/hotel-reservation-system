
const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const {
  getHotels,
  getHotelById,
  createHotel,
  updateHotel,
  deleteHotel,
  addReview,
  searchHotels
} = require('../controllers/hotelController');

router.route('/')
  .get(getHotels)
  .post(protect, admin, createHotel);

router.get('/search', searchHotels);

router.route('/:id')
  .get(getHotelById)
  .put(protect, admin, updateHotel)
  .delete(protect, admin, deleteHotel);

router.post('/:id/reviews', protect, addReview);

module.exports = router;
