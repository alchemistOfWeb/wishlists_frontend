import axios from "axios"

import { API_BASE_URL, REQUEST_TIMEOUT } from "../constants/api"
import { getToken } from "../utils/token"
import { logoutAndRedirect } from "../utils/auth"
import { HTTP_STATUS } from "../constants/http"

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT,
})

client.interceptors.request.use((config) => {
  const token = getToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === HTTP_STATUS.UNAUTHORIZED) {
      logoutAndRedirect()
    }

    return Promise.reject(error)
  }
)

export default client