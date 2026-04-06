import axios from 'axios'

const API = 'http://localhost:3000/api/auth'

const login = async (email, password) => {
  const response = await axios.post(`${API}/login`, { email, password })
  return response.data
}

const register = async (userData) => {
  const response = await axios.post(`${API}/register`, userData)
  return response.data
}

export default { login, register }