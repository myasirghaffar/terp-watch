import axios from "axios"
import { store } from "../store/store"
import { useNavigate } from "react-router-dom"

const API_BASE_URL = "https://twb.workbrink.com/api/"
export const IMAGE_BASE_URL = "https://twb.workbrink.com/"

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
})

axiosInstance.interceptors.request.use((config) => {
  const token = store.getState().auth.token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      if (window.location.pathname !== "/") {
        window.location.href = "/";
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance
