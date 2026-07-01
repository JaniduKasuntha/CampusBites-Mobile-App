import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// Detect the base URL
const API_BASE_URL = (
  process.env.EXPO_PUBLIC_API_URL ||
  process.env.EXPO_PUBLIC_API_URI ||
  (Platform.OS === 'web' ? 'http://localhost:5000/api' : 'http://192.168.1.4:5000/api')
).replace(/\/$/, ''); // Remove trailing slash to prevent //api errors

const api = axios.create({
  baseURL: API_BASE_URL,
  // Vercel serverless + Mongo cold starts can exceed 10s; RN often reports this as ERR_NETWORK.
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const canUseSecureStore = Platform.OS !== 'web';

const getStoredValue = async (key: string) => {
  if (!canUseSecureStore) {
    return typeof localStorage === 'undefined' ? null : localStorage.getItem(key);
  }

  try {
    return await SecureStore.getItemAsync(key);
  } catch (error) {
    console.warn(`Unable to read ${key} from secure storage:`, error);
    return null;
  }
};

const setStoredValue = async (key: string, value: string | null) => {
  if (!canUseSecureStore) {
    if (typeof localStorage === 'undefined') return;

    if (value) {
      localStorage.setItem(key, value);
    } else {
      localStorage.removeItem(key);
    }
    return;
  }

  if (value) {
    await SecureStore.setItemAsync(key, value);
  } else {
    await SecureStore.deleteItemAsync(key);
  }
};

api.interceptors.request.use(async (config) => {
  const token = await getStoredValue('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response && error.response.status === 401) {
      await clearAuthStorage();
      if (Platform.OS === 'web') {
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
      } else {
        try {
          const { router } = require('expo-router');
          router.replace('/login');
        } catch (e) {
          console.error('Failed to redirect to login:', e);
        }
      }
    }
    return Promise.reject(error);
  }
);

export const setAuthToken = async (token: string | null) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }

  await setStoredValue('token', token);
};

export const getStoredToken = async () => {
  return await getStoredValue('token');
};

export const setStoredUser = async (user: unknown | null) => {
  await setStoredValue('user', user ? JSON.stringify(user) : null);
};

export const getStoredUser = async () => {
  const userStr = await getStoredValue('user');
  return userStr ? JSON.parse(userStr) : null;
};

export const clearAuthStorage = async () => {
  await setAuthToken(null);
  await setStoredUser(null);
};

export { API_BASE_URL };

export default api;
