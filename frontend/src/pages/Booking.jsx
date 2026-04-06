import { useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios';
import RoomReviews from './RoomReviews'

const Booking = () => {
  const { state } = useLocation()
  const room = state?.room

  console.log("Full room object:", room)        // ADD THIS
  console.log("Room _id:", room?._id)           // ADD THIS
  console.log("Room keys:", Object.keys(room ?? {}))  // ADD THIS

  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [payment, setPayment] = useState('cash')

  if (!room) return <p className="text-center mt-10">No room selected</p>

  // Images array
  const images = room.images?.length ? room.images : room.image ? [room.image] : []

  // Date validation
  const today = new Date().toISOString().split('T')[0]
  const isCheckInValid = checkIn ? checkIn >= today : true
  const isCheckOutValid = checkIn && checkOut ? checkOut > checkIn : true
  

  // Calculate nights
  const nights =
    checkIn && checkOut
      ? Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))
      : 0

  // Total price in Rs
  const totalPrice = nights * room.price

  const handleBooking = async () => {
    if (!checkIn || !checkOut) {
      alert('Please select check-in and check-out dates')
      return
    }

    if (!isCheckInValid) {
      alert('Check-in date cannot be in the past')
      return
    }

    if (!isCheckOutValid) {
      alert('Check-out date must be after check-in')
      return
    }

    if (nights < 1) {
      alert('Minimum stay is 1 night')
      return
    }
    
    if (nights > 30) {
      alert('Maximum stay is 30 nights. Please contact hotel for longer stays.')
      return
    }

    const token = localStorage.getItem('token')
    if (!token) {
      alert('You must be logged in to book a room')
      return
    }

    const bookingData = {
      roomId: room._id,
      roomType: room.type,
      checkIn,
      checkOut,
      guests: 2,
      paymentMethod: payment
    }

    try {
      const res = await fetch('http://localhost:3000/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(bookingData)
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Booking failed')

      // ✅ NEW eSewa code
      if (payment === 'esewa' && data.esewaConfig) {
        const config = data.esewaConfig

        const form = document.createElement('form')
        form.method = 'POST'
        form.action = config.esewaUrl

        const fields = {
          amount: config.amount,
          tax_amount: config.tax_amount,
          total_amount: config.total_amount,
          transaction_uuid: config.transaction_uuid,
          product_code: config.product_code,
          product_service_charge: config.product_service_charge,
          product_delivery_charge: config.product_delivery_charge,
          success_url: config.success_url,
          failure_url: config.failure_url,
          signed_field_names: config.signed_field_names,
          signature: config.signature
        }

        Object.entries(fields).forEach(([key, value]) => {
          const input = document.createElement('input')
          input.type = 'hidden'
          input.name = key
          input.value = value
          form.appendChild(input)
        })

        document.body.appendChild(form)
        form.submit() // ✅ Redirects to eSewa

      } else {
        alert('Booking successful (Cash)')
      }

    } catch (err) {
      console.error(err)
      alert(err.message)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Room Title */}
      <h1 className="text-3xl font-bold mb-6">{room.name}</h1>

      {/* Images Full Width */}
      <div className="space-y-4 mb-8">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`room-${i}`}
            className="w-full object-cover rounded-xl"
          />
        ))}
      </div>

      {/* Booking Card */}
      <div className="bg-white shadow-lg rounded-xl p-6 space-y-5">
        {/* Date Selection */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium">Check-In</label>
            <input
              type="date"
              min={today}
              value={checkIn}
              onChange={e => setCheckIn(e.target.value)}
              className="w-full border p-2 rounded"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Check-Out</label>
            <input
              type="date"
              min={checkIn || today}
              value={checkOut}
              onChange={e => setCheckOut(e.target.value)}
              className="w-full border p-2 rounded"
            />
          </div>
        </div>

        {/* Price Summary */}
        {nights > 0 && (
          <div className="bg-gray-100 p-4 rounded-lg">
            <p>Nights: {nights}</p>
            <p className="font-semibold text-lg">
              Total: Rs. {totalPrice.toLocaleString()}
            </p>
          </div>
        )}

        {/* Payment Options */}
        <div>
          <p className="font-medium mb-2">Payment Method</p>
          <div className="flex gap-6">
            <label>
              <input
                type="radio"
                value="cash"
                checked={payment === 'cash'}
                onChange={() => setPayment('cash')}
              />{' '}
              Cash
            </label>

            <label>
              <input
                type="radio"
                value="esewa"
                checked={payment === 'esewa'}
                onChange={() => setPayment('esewa')}
              />{' '}
              eSewa
            </label>
          </div>
        </div>

        {/* Confirm Booking */}
        <button
          onClick={handleBooking}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
        >
          Confirm Booking
        </button>
      </div>
      {room._id && <RoomReviews roomId={room._id} />}
    </div>
  )
}



export default Booking