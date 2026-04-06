import api from './api'

const bookingService = {
  createBooking: async (bookingData) => {
    const response = await api.post('/bookings', bookingData)
    return response.data
  },

  getUserBookings: async () => {
    const response = await api.get('/bookings/my-bookings')
    return response.data
  },

  getBookingById: async (id) => {
    const response = await api.get(`/bookings/${id}`)
    return response.data
  },

  cancelBooking: async (id) => {
    const response = await api.put(`/bookings/${id}/cancel`)
    return response.data
  },

  updateBooking: async (id, bookingData) => {
    const response = await api.put(`/bookings/${id}`, bookingData)
    return response.data
  }
}

export default bookingService