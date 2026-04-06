import { useEffect, useState } from 'react'
import jsPDF from 'jspdf'

const PaymentSuccess = () => {
  const [booking, setBooking] = useState(null)

  useEffect(() => {
    const verifyPayment = async () => {
      const urlParams = new URLSearchParams(window.location.search)
      const data = urlParams.get('data')
      if (!data) return

      try {
        const token = localStorage.getItem('token')
        const res = await fetch('http://localhost:3000/api/bookings/verify-payment', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ data })
        })
        const result = await res.json()
        console.log('Payment verified:', result)
        if (result.booking) setBooking(result.booking)
      } catch (err) {
        console.error('Verification error:', err)
      }
    }

    verifyPayment()
  }, [])

  const downloadPDF = () => {
    if (!booking) return

    const doc = new jsPDF()

    // ✅ Header
    doc.setFontSize(22)
    doc.setTextColor(34, 139, 34)
    doc.text('Hotel Reservation System', 105, 20, { align: 'center' })

    doc.setFontSize(16)
    doc.setTextColor(0, 0, 0)
    doc.text('Booking Confirmation Receipt', 105, 32, { align: 'center' })

    // ✅ Divider line
    doc.setDrawColor(34, 139, 34)
    doc.setLineWidth(0.5)
    doc.line(20, 38, 190, 38)

    // ✅ Booking details
    doc.setFontSize(12)
    doc.setTextColor(50, 50, 50)

    const details = [
      ['Booking ID', booking._id],
      ['Room Type', booking.roomType?.toUpperCase()],
      ['Check-In', new Date(booking.checkIn).toLocaleDateString()],
      ['Check-Out', new Date(booking.checkOut).toLocaleDateString()],
      ['Guests', booking.guests],
      ['Payment Method', 'eSewa'],
      ['Payment Status', 'PAID ✓'],
      ['Total Amount', `Rs. ${booking.totalPrice?.toLocaleString()}`],
    ]

    let y = 55
    details.forEach(([label, value]) => {
      doc.setFont('helvetica', 'bold')
      doc.text(`${label}:`, 30, y)
      doc.setFont('helvetica', 'normal')
      doc.text(`${value}`, 100, y)
      y += 12
    })

    // ✅ Footer
    doc.setDrawColor(34, 139, 34)
    doc.line(20, y + 5, 190, y + 5)
    doc.setFontSize(10)
    doc.setTextColor(100, 100, 100)
    doc.text('Thank you for booking with us!', 105, y + 15, { align: 'center' })
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 105, y + 22, { align: 'center' })

    // ✅ Save PDF
    doc.save(`booking-${booking._id}.pdf`)
  }

  return (
    <div className="text-center mt-20 px-4">
      <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-10">
        <div className="text-6xl mb-4">✅</div>
        <h1 className="text-3xl font-bold text-green-600 mb-2">Payment Successful!</h1>
        <p className="text-gray-600 mb-6">Your booking is confirmed and payment is verified.</p>

        {booking && (
          <div className="bg-gray-50 rounded-lg p-4 text-left mb-6 text-sm space-y-2">
            <p><strong>Booking ID:</strong> {booking._id}</p>
            <p><strong>Room Type:</strong> {booking.roomType}</p>
            <p><strong>Check-In:</strong> {new Date(booking.checkIn).toLocaleDateString()}</p>
            <p><strong>Check-Out:</strong> {new Date(booking.checkOut).toLocaleDateString()}</p>
            <p><strong>Total:</strong> Rs. {booking.totalPrice?.toLocaleString()}</p>
            <p><strong>Status:</strong> <span className="text-green-600 font-bold">PAID ✓</span></p>
          </div>
        )}

        <div className="flex flex-col gap-3">
          <button
            onClick={downloadPDF}
            disabled={!booking}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition disabled:opacity-50"
          >
            ⬇️ Download Receipt PDF
          </button>
          
           <a href="/bookings"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition block"
          >
            View My Bookings
          </a>
        </div>
      </div>
    </div>
  )
}

export default PaymentSuccess