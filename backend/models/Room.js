import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  hotelId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hotel',
    required: false
  },
  roomNumber: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['single', 'double', 'suite', 'deluxe', 'presidential'],
    required: true
  },
  pricePerNight: {
    type: Number,
    required: true
  },
  capacity: {
    type: Number,
    required: true
  },
  description: String,
  amenities: [String],
  images: [String],
  imageUrl: {               // ✅ ADD THIS
    type: String,
    default: '' },

  bookedDates: [
    {
      checkIn: Date,
      checkOut: Date
    }
  ],

  isAvailable: {
    type: Boolean,
    default: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

// ✅ THIS LINE WAS MISSING
const Room = mongoose.model('Room', roomSchema);

// ✅ EXPORT
export default Room;