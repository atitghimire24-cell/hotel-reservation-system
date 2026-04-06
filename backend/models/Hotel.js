import mongoose from 'mongoose';

// Room Schema
const roomSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['single', 'double', 'suite', 'deluxe', 'presidential'],
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  capacity: {
    type: Number,
    required: true,
    min: 1
  },
  available: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  description: String,
  amenities: [String]
});

// Review Schema
const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    required: true,
    maxlength: 500
  },
  date: {
    type: Date,
    default: Date.now
  }
});

// Hotel Schema
const hotelSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a hotel name'],
    trim: true,
    maxlength: [100, 'Name cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [2000, 'Description cannot be more than 2000 characters']
  },
  location: {
    address: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    state: String,
    country: {
      type: String,
      required: true
    },
    zipCode: String,
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  images: [{
    url: String,
    publicId: String,
    isMain: {
      type: Boolean,
      default: false
    }
  }],
  amenities: [{
    type: String,
    enum: ['wifi', 'parking', 'pool', 'spa', 'gym', 'restaurant', 'bar', 'room service', 'air conditioning', 'breakfast']
  }],
  rooms: [roomSchema],
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  reviews: [reviewSchema],
  totalReviews: {
    type: Number,
    default: 0
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Calculate average rating
hotelSchema.methods.calculateAverageRating = function() {
  if (this.reviews.length === 0) {
    this.rating = 0;
  } else {
    const sum = this.reviews.reduce((total, review) => total + review.rating, 0);
    this.rating = sum / this.reviews.length;
  }
  this.totalReviews = this.reviews.length;
  return this.save();
};

// Correct model export
const Hotel = mongoose.model('Hotel', hotelSchema);

export default Hotel;