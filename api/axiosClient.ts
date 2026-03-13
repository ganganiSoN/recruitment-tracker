import axios from "axios";

// 1. Create the base configuration
const api = axios.create({
  // baseURL: "https://tracker-api-4l0n.onrender.com/api",
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// 2. The Interceptor: Automatically attach the token to every request
api.interceptors.request.use(
  (config) => {
    // Grab the VIP wristband from local storage
    const token = localStorage.getItem("token");

    // If it exists, attach it to the Authorization header
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default api;
