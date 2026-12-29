import axios, { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { normalizeApiError } from './errorHandler';

declare module 'axios' {
  export interface AxiosRequestConfig {
    /** One-shot bearer token override (e.g. the token returned by /auth/confirm-password). */
    authToken?: string;
  }
}

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api-dev.7lerp.com/central/api';
const TIMEOUT = Number(import.meta.env.VITE_API_TIMEOUT_MS) || 20000;
const X_AUTHORIZATION = import.meta.env.VITE_X_AUTHORIZATION || '';
const TOKEN_KEY = '7l-access-token';
const USER_KEY = '7l-auth-user';

export const authStorage = {
  getToken: () => localStorage.getItem(TOKEN_KEY),
  setToken: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  getUserKey: USER_KEY,
  clear: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
};

export const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json, text/plain, */*',
    'X-Authorization': X_AUTHORIZATION,
  },
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (config.headers) {
      config.headers['Accept-Language'] = localStorage.getItem('lang') || 'ar';
      const override = (config as InternalAxiosRequestConfig & { authToken?: string }).authToken;
      const token = override || authStorage.getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(normalizeApiError(error))
);

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    if (error.response?.status === 401) {
      authStorage.clear();
      if (window.location.pathname !== '/auth/login') {
        window.location.href = '/auth/login';
      }
    }
    return Promise.reject(normalizeApiError(error));
  }
);
