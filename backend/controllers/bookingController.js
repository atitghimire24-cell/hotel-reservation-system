

// CREATE BOOKING
import Booking from '../models/Booking.js'
import Room from '../models/Room.js'
import crypto from 'crypto'

// eSewa sandbox config
const ESEWA_SECRET = '8gBm/:&EnhH.1/q'  // ✅ sandbox secret key
const ESEWA_URL = 'https://rc-epay.esewa.com.np/api/epay/main/v2/form'  // ✅ sandbox URL

// CREATE BOOKING
export const createBooking = async (req, res) => {
  try {
    const { roomId, checkIn, checkOut, guests, paymentMethod } = req.body

    const room = await Room.findById(roomId)
    if (!room) return res.status(404).json({ message: 'Room not found' })

    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)
    const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24))

    if (nights <= 0) return res.status(400).json({ message: 'Invalid dates' })

    const existingBookings = await Booking.find({
      room: roomId,
      status: { $in: ['pending', 'confirmed'] },
      checkIn: { $lt: checkOutDate },
      checkOut: { $gt: checkInDate }
    })

    if (existingBookings.length > 0) {
      return res.status(400).json({ message: 'Room not available' })
    }

    const totalPrice = room.pricePerNight * nights

    const booking = await Booking.create({
      user: req.user.id,
      room: roomId,
      roomType: room.type,
      roomPrice: room.pricePerNight,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      guests,
      paymentMethod,
      totalPrice
    })

    // ✅ eSewa payment
    if (paymentMethod === 'esewa') {
      const transactionId = booking._id.toString()
      const amount = totalPrice
      const taxAmount = 0
      const totalAmount = amount

      // ✅ Generate signature
      const message = `total_amount=${totalAmount},transaction_uuid=${transactionId},product_code=EPAYTEST`
      const signature = crypto
        .createHmac('sha256', ESEWA_SECRET)
        .update(message)
        .digest('base64')

      // ✅ Send eSewa form data to frontend
      return res.status(201).json({
        booking,
        paymentMethod: 'esewa',
        esewaConfig: {
          amount: amount,
          tax_amount: taxAmount,
          total_amount: totalAmount,
          transaction_uuid: transactionId,
          product_code: 'EPAYTEST',
          product_service_charge: 0,
          product_delivery_charge: 0,
          success_url: 'http://localhost:5173/payment/success',
          failure_url: 'http://localhost:5173/payment/failure',
          signed_field_names: 'total_amount,transaction_uuid,product_code',
          signature: signature,
          esewaUrl: ESEWA_URL
        }
      })
    }

    // ✅ Cash payment
    res.status(201).json(booking)

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: error.message })
  }
}




// VERIFY ESEWA PAYMENT
export const verifyEsewaPayment = async (req, res) => {
  try {
    const { data } = req.body

    // ✅ Decode base64 data from eSewa
    const decodedData = JSON.parse(Buffer.from(data, 'base64').toString('utf-8'))
    console.log('eSewa response:', decodedData)

    const { transaction_uuid, status, total_amount } = decodedData

    if (status !== 'COMPLETE') {
      return res.status(400).json({ message: 'Payment not complete' })
    }

    // ✅ Update booking payment status
    const booking = await Booking.findByIdAndUpdate(
      transaction_uuid,
      {
        paymentStatus: 'paid',
        status: 'confirmed'
      },
      { new: true }
    )

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' })
    }

    res.json({ message: 'Payment verified', booking })

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: error.message })
  }
}



// GET USER BOOKINGS
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('room')
      .populate('user', 'name email') 
      .sort('-createdAt')

    res.json(bookings)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// GET SINGLE BOOKING
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('room')

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' })
    }

    if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' })
    }

    res.json(booking)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// CANCEL BOOKING
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' })
    }

    if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' })
    }

    booking.status = 'cancelled'
    await booking.save()

    res.json({ message: 'Booking cancelled' })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}


export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .populate('room')
      .sort('-createdAt')

    res.json(bookings)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}


export const updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
    if (!booking) return res.status(404).json({ message: 'Booking not found' })

    const { checkIn, checkOut, guests, status } = req.body  // ✅ added status

    if (checkIn) booking.checkIn = new Date(checkIn)
    if (checkOut) booking.checkOut = new Date(checkOut)
    if (guests) booking.guests = guests
    if (status) booking.status = status  // ✅ admin can update status

    await booking.save()
    res.json({ message: 'Booking updated', booking })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}



// MARK AS PAID
export const markAsPaid = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { paymentStatus: 'paid' },
      { new: true }
    )
    if (!booking) return res.status(404).json({ message: 'Booking not found' })
    res.json({ message: 'Marked as paid', booking })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const deleteBooking = async(req, res) => {
  try{
    const booking  = await Booking.findByIdAndDelete(req.params.id)
    if (!booking) return res.status(400).json({message: 'Booking not found'})
     }catch (error){
     res.json({message: 'Booking deleted successfully'})
  }
}



