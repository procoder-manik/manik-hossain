import axios from 'axios';

/**
 * Pre-configured Axios instance. Automatically attaches the JWT from
 * localStorage on every request. Base URL points to the Express API
 * (proxied through Vite in development).
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  headers: { 'Content-Type': 'application/json' },
});

// Attach token before every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// On 401 → clear local state
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      // Only redirect if not already on login
      if (!window.location.pathname.startsWith('/dashboard/login')) {
        window.location.href = '/dashboard/login';
      }
    }
    return Promise.reject(err);
  }
);

export default api;
