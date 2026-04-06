import express from 'express'
import User from '../models/User.js'
import { protect, admin } from '../middleware/authMiddleware.js'

const router = express.Router()

// Get all users (admin only)
router.get('/users', protect, admin, async (req, res) => {
  const users = await User.find().select('-password')
  res.json(users)
})

// Make user admin
router.put('/make-admin/:id', protect, admin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    if (user) {
      user.isAdmin = true
      await user.save()
      res.json({ message: 'User is now admin' })
    } else {
      res.status(404).json({ message: 'User not found' })
    }
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router