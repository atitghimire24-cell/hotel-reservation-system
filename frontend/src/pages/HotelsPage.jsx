import { Link } from 'react-router-dom'

const HotelsPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-center mb-10">
        Choose Room Type
      </h1>

      <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
        <Link to="/rooms?type=single">
          <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition cursor-pointer">
            <img
              src="/src/assets/standard1.jpg"
              className="h-56 w-full object-cover"
              alt="Single Room"
            />
            <div className="p-6">
              <h2 className="font-bold text-xl">Single Room</h2>
              <p className="text-gray-500 mt-1">Budget Friendly · 1 Guest</p>
              <p className="font-bold text-green-600 mt-2">Rs 1500 / night</p>
            </div>
          </div>
        </Link>

        <Link to="/rooms?type=suite">
          <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition cursor-pointer">
            <img
              src="/src/assets/suite1.jpg"
              className="h-56 w-full object-cover"
              alt="Suite Room"
            />
            <div className="p-6">
              <h2 className="font-bold text-xl">Suite Room</h2>
              <p className="text-gray-500 mt-1">Luxury · Up to 4 Guests</p>
              <p className="font-bold text-green-600 mt-2">Rs 6000 / night</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default HotelsPage