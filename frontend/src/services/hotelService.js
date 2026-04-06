import api from './api'

const hotelService = {
  getAllHotels: async (filters = {}) => {
    const response = await api.get('/hotels', { params: filters })
    return response.data
  },

  getHotelById: async (id) => {
    const response = await api.get(`/hotels/${id}`)
    return response.data
  },

  searchHotels: async (searchParams) => {
    const response = await api.get('/hotels/search', { params: searchParams })
    return response.data
  },

  getHotelReviews: async (id) => {
    const response = await api.get(`/hotels/${id}/reviews`)
    return response.data
  },

  addReview: async (id, reviewData) => {
    const response = await api.post(`/hotels/${id}/reviews`, reviewData)
    return response.data
  }
}

export default hotelService