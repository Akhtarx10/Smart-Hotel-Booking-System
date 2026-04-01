import axios from 'axios';

const api = axios.create({
  baseURL: (import.meta.env.VITE_API_URL || "http://localhost:5600") + "/api",
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || '';
    const isAuthCheck = url.endsWith('auth/me') || url.endsWith('auth/account-data');
    const isLoginPage = window.location.pathname === '/login';

    if (error.response) {
      const status = error.response.status;

      if (status === 401) {
        console.warn("[API] Unauthorized access - 401. Redux will handle state cleanup.");
      } else if (status === 429) {
        console.error("[API] Rate limit exceeded. Please wait a moment before trying again.");
      }

      else if (status >= 500) {
        window.location.href = '/error-500';
      }
    }
    return Promise.reject(error);
  }
);

export default api;