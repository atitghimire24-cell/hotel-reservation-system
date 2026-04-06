import { useEffect, useState } from 'react'
import AdminSidebar from '../../components/hotels/AdminSidebar.jsx'

const ManageRooms = () => {
  const [rooms, setRooms] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [imageFile, setImageFile] = useState(null)      // ✅ file state
  const [imagePreview, setImagePreview] = useState('')   // ✅ preview state
  const [form, setForm] = useState({
    roomNumber: '',
    type: 'single',
    pricePerNight: '',
    capacity: '',
    description: ''
  })
  const token = localStorage.getItem('token')

  const fetchRooms = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/rooms')
      const data = await res.json()
      setRooms(data.data || [])
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => { fetchRooms() }, [])

  // ✅ Handle file select from device
  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImageFile(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleAdd = async () => {
    if (!form.roomNumber || !form.pricePerNight || !form.capacity) {
      alert('Please fill all required fields')
      return
    }
    if (form.pricePerNight < 1) {
      alert('Price must be at least 1')
      return
    }

    try {
      let imageUrl = ''

      // ✅ Upload image first if selected
      if (imageFile) {
        const formData = new FormData()
        formData.append('image', imageFile)

        const uploadRes = await fetch('http://localhost:3000/api/rooms/upload', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: formData
        })
        const uploadData = await uploadRes.json()
        imageUrl = uploadData.imageUrl || ''
      }

      // ✅ Save room with image URL
      const res = await fetch('http://localhost:3000/api/rooms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ ...form, imageUrl })
      })

      if (res.ok) {
        alert('Room added successfully')
        setShowForm(false)
        setImageFile(null)
        setImagePreview('')
        setForm({
          roomNumber: '', type: 'single', pricePerNight: '',
          capacity: '', description: ''
        })
        fetchRooms()
      } else {
        const data = await res.json()
        alert(data.message || 'Failed to add room')
      }
    } catch (err) {
      console.error(err)
      alert('Something went wrong')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this room?')) return
    try {
      const res = await fetch(`http://localhost:3000/api/rooms/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.ok) {
        alert('Room deleted')
        fetchRooms()
      }
    } catch (err) {
      alert('Something went wrong')
    }
  }

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 p-8 bg-gray-50">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Manage Rooms</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            {showForm ? 'Cancel' : '+ Add Room'}
          </button>
        </div>

        {/* Add Room Form */}
        {showForm && (
          <div className="bg-white p-6 rounded-xl shadow mb-6 space-y-4">
            <h2 className="text-xl font-bold">Add New Room</h2>
            <div className="grid grid-cols-2 gap-4">

              <input
                placeholder="Room Number *"
                value={form.roomNumber}
                onChange={e => setForm({...form, roomNumber: e.target.value})}
                className="border p-2 rounded"
              />

              <select
                value={form.type}
                onChange={e => setForm({...form, type: e.target.value})}
                className="border p-2 rounded"
              >
                <option value="single">Single</option>
                
                <option value="deluxe">Deluxe</option>
                <option value="suite">Suite</option>
              </select>

              <input
                placeholder="Price Per Night *"
                type="number"
                min="1"
                value={form.pricePerNight}
                onChange={e => setForm({...form, pricePerNight: Math.max(1, Number(e.target.value))})}
                className="border p-2 rounded"
              />

              <input
                placeholder="Capacity *"
                type="number"
                min="1"
                value={form.capacity}
                onChange={e => setForm({...form, capacity: Math.max(1, Number(e.target.value))})}
                className="border p-2 rounded"
              />

              <input
                placeholder="Description"
                value={form.description}
                onChange={e => setForm({...form, description: e.target.value})}
                className="border p-2 rounded col-span-2"
              />

              {/* ✅ Upload from device */}
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">
                  Room Image (upload from device)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="border p-2 rounded w-full"
                />
              </div>

              {/* ✅ Image preview */}
              {imagePreview && (
                <div className="col-span-2">
                  <p className="text-sm text-gray-500 mb-1">Preview:</p>
                  <img
                    src={imagePreview}
                    alt="preview"
                    className="h-40 w-full object-cover rounded-lg"
                  />
                </div>
              )}
            </div>

            <button
              onClick={handleAdd}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Save Room
            </button>
          </div>
        )}

        {/* Rooms List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rooms.map(room => (
            <div key={room._id} className="bg-white rounded-xl shadow overflow-hidden">
              {room.imageUrl ? (
                <img
                  src={room.imageUrl}
                  alt={`Room ${room.roomNumber}`}
                  className="w-full h-40 object-cover"
                />
              ) : (
                <div className="w-full h-40 bg-gray-200 flex items-center justify-center">
                  <p className="text-gray-400 text-sm">No Image</p>
                </div>
              )}

              <div className="p-5">
                <h2 className="text-xl font-bold mb-1">Room {room.roomNumber}</h2>
                <p className="text-gray-500 text-sm mb-2">{room.description}</p>
                <p>Type: <strong>{room.type}</strong></p>
                <p>Capacity: <strong>{room.capacity} guests</strong></p>
                <p>Price: <strong>Rs. {room.pricePerNight}/night</strong></p>
                <button
                  onClick={() => handleDelete(room._id)}
                  className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
                >
                  🗑️ Delete Room
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ManageRooms