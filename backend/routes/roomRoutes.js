import express from 'express';
import {
  getRoomsByHotel,
  getRoom,
  createRoom,
  updateAvailability,
  getAllRooms,
  deleteRoom ,
  getAvailableRooms
} from '../controllers/roomController.js'
import upload from '../middleware/upload.js'
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// ✅ Upload route MUST be before /:id route
router.post('/upload', protect, admin, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' })
  res.json({ imageUrl: `http://localhost:3000/uploads/${req.file.filename}` })
})

router.get('/hotel/:hotelId', getRoomsByHotel);
router.get('/', getAllRooms);
router.post('/', protect, admin, createRoom);
router.delete('/:id', protect, admin, deleteRoom); 
router.get('/:id', getRoom);
router.put('/:id/availability', protect, admin, updateAvailability);

export default router;