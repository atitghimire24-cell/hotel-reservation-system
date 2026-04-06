import Room from '../models/Room.js'; // ✅ add .js extension for ES modules

// @desc    Get rooms by hotel
// @route   GET /api/rooms/hotel/:hotelId
export const getRoomsByHotel = async (req, res) => {
  try {
    const rooms = await Room.find({ hotelId: req.params.hotelId });
    res.status(200).json({ success: true, count: rooms.length, data: rooms });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single room
// @route   GET /api/rooms/:id
export const getRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id).populate('hotelId', 'name address');
    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found' });
    }
    res.status(200).json({ success: true, data: room });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create room
// @route   POST /api/rooms
export const createRoom = async (req, res) => {
  try {
    const room = await Room.create(req.body);
    res.status(201).json({ success: true, data: room });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// @desc    Get available rooms by type
// @route   GET /api/rooms
export const getAvailableRooms = async (req, res) => {
  try {
    const { type, checkIn, checkOut } = req.query;

    // Convert strings to Date objects
    const start = new Date(checkIn);
    const end = new Date(checkOut);

    // Find rooms of that type that are available
    const rooms = await Room.find({
      type,
      $or: [
        { bookedDates: { $exists: false } }, // no bookings yet
        { bookedDates: { $not: { $elemMatch: { $gte: start, $lte: end } } } } // dates don't overlap
      ]
    });

    res.status(200).json({ success: true, count: rooms.length, data: rooms });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



// @desc    Get all rooms
export const getAllRooms = async (req, res) => {
  try {
    const { type, checkIn, checkOut } = req.query;

    let filter = {};

    // ✅ filter by type if provided
    if (type) {
      filter.type = type;
    }

    // ✅ filter by dates only if both are provided
    if (checkIn && checkOut) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      filter.$or = [
        { bookedDates: { $exists: false } },
        { bookedDates: { $not: { $elemMatch: { $gte: start, $lte: end } } } }
      ];
    }

    const rooms = await Room.find(filter);

    res.status(200).json({
      success: true,
      count: rooms.length,
      data: rooms
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
// @desc    Update room availability
// @route   PUT /api/rooms/:id/availability
export const updateAvailability = async (req, res) => {
  try {
    const room = await Room.findByIdAndUpdate(
      req.params.id,
      { isAvailable: req.body.isAvailable },
      { new: true, runValidators: true }
    );

    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found' });
    }

    res.status(200).json({ success: true, data: room });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



// DELETE ROOM
export const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id)
    if (!room) return res.status(404).json({ message: 'Room not found' })
    res.json({ success: true, message: 'Room deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}