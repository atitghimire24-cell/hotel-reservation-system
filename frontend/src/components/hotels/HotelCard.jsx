import { Link } from 'react-router-dom'
import { FaStar, FaMapMarkerAlt, FaWifi, FaParking, FaSwimmingPool } from 'react-icons/fa'

const HotelCard = ({ hotel }) => {
  const getAmenityIcon = (amenity) => {
    const icons = {
      'wifi': <FaWifi className="text-gray-500" />,
      'parking': <FaParking className="text-gray-500" />,
      'pool': <FaSwimmingPool className="text-gray-500" />
    }
    return icons[amenity.toLowerCase()] || null
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-48">
        <img 
          src={hotel.images?.[0] || 'https://via.placeholder.com/400x300'} 
          alt={hotel.name}
          className="w-full h-full object-cover"
        />
        {hotel.rating > 0 && (
          <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 flex items-center shadow-md">
            <FaStar className="text-yellow-400 mr-1" />
            <span className="text-sm font-semibold">{hotel.rating}</span>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{hotel.name}</h3>
        
        <div className="flex items-center text-gray-600 mb-2">
          <FaMapMarkerAlt className="mr-1 text-gray-400" />
          <span className="text-sm">{hotel.location?.city}, {hotel.location?.country}</span>
        </div>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{hotel.description}</p>
        
        <div className="flex items-center space-x-3 mb-3">
          {hotel.amenities?.slice(0, 3).map((amenity, index) => (
            <div key={index} className="flex items-center text-sm text-gray-500">
              {getAmenityIcon(amenity)}
              <span className="ml-1 capitalize">{amenity}</span>
            </div>
          ))}
        </div>
        
        <div className="flex justify-between items-center border-t pt-3">
          <div>
            <span className="text-2xl font-bold text-blue-600">${hotel.rooms?.[0]?.price || 0}</span>
            <span className="text-gray-500"> / night</span>
          </div>
          <Link
            to={`/hotels/${hotel._id}`}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HotelCard