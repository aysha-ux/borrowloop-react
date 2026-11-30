
import axiosInstance from './axiosInstance'

const axiosService = async (httpMethod, url, reqBody = null) => {
  const response = await axiosInstance({
    method: httpMethod,
    url,
    data: reqBody
  })

  return response
}

export default axiosService
