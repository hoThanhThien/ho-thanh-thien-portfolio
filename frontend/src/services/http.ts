import axios, { AxiosError } from 'axios';
import { useAuthStore } from '../store/auth-store';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? '/api';

export const http = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken() {
  const { refreshToken, logout, setSession, user } = useAuthStore.getState();
  if (!refreshToken) {
    logout();
    return null;
  }

  try {
    const response = await axios.post(`${apiBaseUrl}/auth/refresh`, { refreshToken });
    const payload = response.data as {
      accessToken: string;
      refreshToken: string;
      user: typeof user;
    };
    const nextUser = payload.user ?? user;
    if (!nextUser) {
      logout();
      return null;
    }
    setSession({
      accessToken: payload.accessToken,
      refreshToken: payload.refreshToken,
      user: nextUser,
    });
    return payload.accessToken;
  } catch {
    logout();
    return null;
  }
}

http.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

http.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status !== 401 || !error.config || error.config.url?.includes('/auth/refresh')) {
      return Promise.reject(error);
    }

    if (!refreshPromise) {
      refreshPromise = refreshAccessToken();
    }

    const nextToken = await refreshPromise;
    refreshPromise = null;

    if (!nextToken) {
      return Promise.reject(error);
    }

    error.config.headers.Authorization = `Bearer ${nextToken}`;
    return http.request(error.config);
  },
);
