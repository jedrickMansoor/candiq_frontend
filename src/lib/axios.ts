
import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
} from 'axios';

declare module 'axios' {
  export interface InternalAxiosRequestConfig {
    _retry?: boolean;
  }
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/';

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Prevent multiple refresh requests at the same time.
let refreshPromise: Promise<void> | null = null;

api.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    const originalRequest = error.config;

    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    // Don't retry the same request multiple times.
    if (originalRequest._retry) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url || '';

    // Don't refresh for login, register or refresh requests.
    if (
      requestUrl.includes('/auth/login') ||
      requestUrl.includes('/auth/register') ||
      requestUrl.includes('/auth/refresh')
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      // All simultaneous 401 requests share one refresh request.
      if (!refreshPromise) {
        refreshPromise = axios
          .post(
            `${BASE_URL}auth/refresh`,
            {},
            { withCredentials: true }
          )
          .then(() => undefined)
          .finally(() => {
            refreshPromise = null;
          });
      }

      await refreshPromise;

      // Retry the original request with the new cookies.
      return api(originalRequest);
    } catch (refreshError) {
      // Only a rejected refresh (401/403) means the session is dead.
      // Network errors or 5xx responses must not log the user out.
      const status = axios.isAxiosError(refreshError)
        ? refreshError.response?.status
        : undefined;

      if (
        (status === 401 || status === 403) &&
        typeof window !== 'undefined' &&
        !window.location.pathname.startsWith('/login')
      ) {
        console.warn('[auth-debug] axios: refresh failed with', status, '→ /login');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.assign('/login');
      } else if (typeof window !== 'undefined') {
        console.warn('[auth-debug] axios: refresh failed, status =', status, '(no redirect)');
      }

      return Promise.reject(refreshError);
    }
  }
);

export default api;
