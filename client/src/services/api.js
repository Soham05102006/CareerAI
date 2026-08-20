import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Important for sending/receiving cookies (JWT)
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor (optional, if we use bearer tokens instead of cookies in some cases)
api.interceptors.request.use(
  (config) => {
    // We are using httpOnly cookies, so we don't necessarily need to attach tokens manually here
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle 401 Unauthorized (expired token, etc.)
    if (error.response && error.response.status === 401) {
      // You could dispatch an event here or call a function to logout the user
      // if you had a global event bus or something similar.
      // But for now, we'll let the AuthContext handle the errors thrown by api calls.
      console.log('Unauthorized access detected');
    }
    return Promise.reject(error);
  }
);

export default api;
