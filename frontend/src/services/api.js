import axios from 'axios';
import { auth } from '../config/firebase';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor — attach a fresh Firebase ID token on every request.
// Firebase tokens expire after 1 hour; getIdToken(true) auto-refreshes them.
API.interceptors.request.use(
  async (config) => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      try {
        // Pass `true` to force refresh if token is close to expiry
        const idToken = await currentUser.getIdToken(false);
        config.headers.Authorization = `Bearer ${idToken}`;
      } catch (err) {
        console.error('[API] Failed to retrieve Firebase ID token:', err.message);
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
