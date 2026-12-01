
import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 10000
})

// Global response error handling
axiosInstance.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response) {
      const status = error.response.status

      if (status === 401) {
        console.log('Unauthorized access')
      } else if (status === 404) {
        console.log('Resource not found')
      } else if (status >= 500) {
        console.log('Server error')
      } else {
        console.log('HTTP error:', status)
      }
    } else if (error.request) {
      console.log('No response from server')
    } else {
      console.log('Request error:', error.message)
    }

    return Promise.reject(error)
  }
)

export default axiosInstance
