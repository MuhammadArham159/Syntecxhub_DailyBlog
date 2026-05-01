import axios from 'axios'
import toast from 'react-hot-toast'
import { API_BASE } from '../utils/constants'

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('dailyblog_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Something went wrong'

    if (error.response?.status === 401) {
      localStorage.removeItem('dailyblog_token')
      localStorage.removeItem('dailyblog_user')
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login'
      }
    }

    if (error.response?.status >= 500) {
      toast.error('Server error. Please try again.')
    }

    return Promise.reject(error)
  }
)

export default api