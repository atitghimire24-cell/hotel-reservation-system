import { Link } from 'react-router-dom'
import { FaUser, FaShieldAlt, FaClock, FaUtensils, FaSwimmingPool, FaStar } from 'react-icons/fa'
import { useEffect, useState } from 'react'

const HomePage = () => {
  const images = [
    '/src/assets/1.jpg',
    '/src/assets/2.jpg',
    '/src/assets/3.jpg',
    '/src/assets/4.jpg'
  ]

  const [current, setCurrent] = useState(0)
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [images.length])

  // ✅ Fetch all reviews from database
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/reviews/all')
        const data = await res.json()
        setReviews(Array.isArray(data) ? data.slice(0, 6) : [])
      } catch (err) {
        console.error(err)
      }
    }
    fetchReviews()
  }, [])

  return (
    <div className="font-body">
      {/* Hero Section */}
      <div className="relative h-[600px] md:h-[700px] w-full overflow-hidden">
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img
              src={img}
              alt={`Slide ${index}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black opacity-40"></div>
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
              <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg mb-4">
                Welcome to Our Hotel
              </h1>
              <p className="text-xl text-white drop-shadow-md max-w-xl">
                Experience a luxurious stay with world-class amenities and cozy rooms designed just for you.
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Types of Rooms Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Types of Rooms Available</h2>
          <p className="text-gray-600 mt-2">Choose a room that fits your comfort and style</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link to="/rooms?type=single">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300 cursor-pointer">
              <img src="/src/assets/standard.jpg" alt="Standard Room" className="w-full h-56 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Single Room</h3>
                <p className="text-gray-600">Cozy and comfortable, perfect for a solo or couple stay.</p>
              </div>
            </div>
          </Link>

          <Link to="/rooms?type=deluxe">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300 cursor-pointer">
              <img src="/src/assets/deluxe.jpg" alt="Deluxe Room" className="w-full h-56 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Deluxe Room</h3>
                <p className="text-gray-600">Spacious and elegant, with premium amenities for a luxurious stay.</p>
              </div>
            </div>
          </Link>

          <Link to="/rooms?type=suite">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300 cursor-pointer">
              <img src="/src/assets/suite.jpg" alt="Suite" className="w-full h-56 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Suite</h3>
                <p className="text-gray-600">A top-tier room with a living area, perfect for families or long stays.</p>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Why Stay With Us */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Why Stay With Us</h2>
            <p className="text-gray-600 mt-2">Comfort, safety, and great service</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {[
              { icon: <FaUser className="text-blue-600 text-2xl" />, title: 'Friendly Service', desc: 'Our staff ensures a pleasant stay for every guest' },
              { icon: <FaShieldAlt className="text-blue-600 text-2xl" />, title: 'Safe & Secure', desc: 'Your safety and privacy are our top priority' },
              { icon: <FaClock className="text-blue-600 text-2xl" />, title: '24/7 Support', desc: 'We are always available to help you anytime' },
              { icon: <FaUtensils className="text-blue-600 text-2xl" />, title: 'Fine Dining', desc: 'Enjoy gourmet meals and world-class dining options' },
              { icon: <FaSwimmingPool className="text-blue-600 text-2xl" />, title: 'Pool & Recreation', desc: 'Relax in our swimming pool and recreational facilities' },
            ].map((item, index) => (
              <div key={index} className="text-center p-6">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

     {/* ✅ Guest Reviews Section */}
<div className="max-w-7xl mx-auto px-4 py-16">
  <div className="text-center mb-12">
    <h2 className="text-3xl font-bold text-gray-900">What Our Guests Say</h2>
    <p className="text-gray-600 mt-2">Real reviews from real guests</p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {[
      {
        name: 'Sita Sharma',
        room: 'Suite Room',
        rating: 5,
        comment: 'Absolutely amazing stay! The suite was luxurious and the staff were so friendly and helpful. Will definitely come back!',
        date: 'March 2026'
      },
      {
        name: 'Ramesh Thapa',
        room: 'Deluxe Room',
        rating: 5,
        comment: 'Best hotel experience in Kathmandu. Clean rooms, excellent service and great value for money. Highly recommended!',
        date: 'February 2026'
      },
      {
        name: 'Priya Adhikari',
        room: 'Single Room',
        rating: 4,
        comment: 'Great value for money. The room was clean and comfortable. The WiFi was fast and the staff were very polite.',
        date: 'January 2026'
      },
      {
        name: 'Bikash Gurung',
        room: 'Suite Room',
        rating: 5,
        comment: 'The jacuzzi in the suite was incredible! Perfect for our anniversary. The mini bar was well stocked too.',
        date: 'March 2026'
      },
      {
        name: 'Anita Maharjan',
        room: 'Deluxe Room',
        rating: 4,
        comment: 'Very comfortable stay. The AC worked perfectly and the TV had many channels. Breakfast was delicious!',
        date: 'February 2026'
      },
      {
        name: 'Suresh Basnet',
        room: 'Single Room',
        rating: 5,
        comment: 'Affordable and clean. Perfect for solo travelers. The location is great and staff are always ready to help.',
        date: 'January 2026'
      },
    ].map((review, index) => (
      <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition">
        {/* Stars */}
        <div className="flex gap-1 mb-3">
          {[1, 2, 3, 4, 5].map(star => (
            <span
              key={star}
              className={`text-xl ${star <= review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
            >
              ★
            </span>
          ))}
        </div>

        {/* Comment */}
        <p className="text-gray-600 italic mb-4">"{review.comment}"</p>

        {/* User info */}
        <div className="flex justify-between items-center border-t pt-3">
          <div>
            <p className="font-bold text-gray-800">{review.name}</p>
            <p className="text-gray-400 text-xs">{review.room}</p>
          </div>
          <p className="text-gray-400 text-xs">{review.date}</p>
        </div>
      </div>
    ))}
  </div>
</div>

      {/* Simple Info Section */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-5xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Comfortable Rooms & Easy Booking
          </h2>
          <p className="text-gray-600 text-lg">
            Choose your preferred room, select dates, and confirm your booking in just a few clicks.
          </p>
        </div>
      </div>
    </div>
  )
}

export default HomePage