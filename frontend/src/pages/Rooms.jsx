import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";

// Import local images as fallback
import room101 from "../assets/deluxe1.jpg";
import room102 from "../assets/deluxe2.jpg";
import room103 from "../assets/deluxe3.jpg";
import room201 from "../assets/standard1.jpg";
import room202 from "../assets/standard2.jpg";
import room301 from "../assets/suite1.jpg";
import standard1 from "../assets/standard1.jpg";
import standard2 from "../assets/standard2.jpg";
import suite1 from "../assets/suite1.jpg";
import deluxe1 from "../assets/deluxe1.jpg";

// Map room numbers to local images
const roomImages = {
  "101": room101,
  "102": room102,
  "103": room103,
  "201": room201,
  "202": room202,
  "301": room301,
}

// ✅ Fallback images by room type
const typeImages = {
  single: standard1,
  double: standard2,
  deluxe: deluxe1,
  suite: suite1,
}

const Rooms = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const type = queryParams.get("type");
  const checkIn = queryParams.get("checkIn");
  const checkOut = queryParams.get("checkOut");

  const [rooms, setRooms] = useState([]);

  const fetchRooms = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/rooms`, {
        params: { type, checkIn, checkOut },
      });
      setRooms(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (type) fetchRooms();
  }, [type, checkIn, checkOut]);

  // ✅ Get best image for a room
  const getRoomImage = (room) => {
    if (room.imageUrl) return room.imageUrl                    // 1. DB image
    if (roomImages[room.roomNumber]) return roomImages[room.roomNumber]  // 2. local by number
    return typeImages[room.type] || '/placeholder.jpg'         // 3. local by type
  }

  if (!type) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-center mb-10">
          Choose Room Type
        </h1>
        <div className="grid md:grid-cols-3 gap-8">
          <Link to="/rooms?type=single">
            <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 transition">
              <img src={standard1} className="h-56 w-full object-cover" alt="Single Room" />
              <div className="p-6">
                <h2 className="font-bold text-xl">Single Room</h2>
              </div>
            </div>
          </Link>

          <Link to="/rooms?type=deluxe">
            <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 transition">
              <img src={deluxe1} className="h-56 w-full object-cover" alt="Deluxe Room" />
              <div className="p-6">
                <h2 className="font-bold text-xl">Deluxe Room</h2>
              </div>
            </div>
          </Link>

          <Link to="/rooms?type=suite">
            <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 transition">
              <img src={suite1} className="h-56 w-full object-cover" alt="Suite" />
              <div className="p-6">
                <h2 className="font-bold text-xl">Suite</h2>
              </div>
            </div>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        {type.toUpperCase()} Rooms
      </h1>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
        {rooms.length === 0 && <p>No rooms available</p>}

        {rooms.map((room) => (
          <div key={room._id} style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            width: "250px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
          }}>
            {/* ✅ Smart image selection */}
            <img
              src={getRoomImage(room)}
              alt={room.type}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "6px"
              }}
            />

           <b> <h2>Room {room.roomNumber}</h2></b>
            <p>{room.description}</p>
            <p>Type: {room.type}</p>
            <p>Capacity: {room.capacity}</p>
            <p><b>Rs {room.pricePerNight}</b></p>

            <Link
              to={`/booking/${room._id}`}
              state={{ room: { ...room, price: room.pricePerNight }, checkIn, checkOut }}
              style={{
                display: "block",
                marginTop: "10px",
                background: "#007bff",
                color: "#fff",
                padding: "8px",
                textAlign: "center",
                borderRadius: "5px"
              }}
            >
              Book Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rooms;