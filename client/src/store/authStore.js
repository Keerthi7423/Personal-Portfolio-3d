import { create } from 'zustand';
import axiosClient from '../api/axiosClient';

const useAuthStore = create((set) => ({
  admin: null,
  isAuthenticated: false,
  isCheckingAuth: true,

  // Verify existing httpOnly cookie on page refresh
  checkAuth: async () => {
    set({ isCheckingAuth: true });
    try {
      const res = await axiosClient.get('/auth/me');
      set({
        admin: res.data,
        isAuthenticated: true,
        isCheckingAuth: false,
      });
    } catch {
      set({
        admin: null,
        isAuthenticated: false,
        isCheckingAuth: false,
      });
    }
  },

  // Login with email & password
  login: async (email, password) => {
    const res = await axiosClient.post('/auth/login', { email, password });
    set({
      admin: res.admin,
      isAuthenticated: true,
      isCheckingAuth: false,
    });
    return res;
  },

  // Logout & clear cookie
  logout: async () => {
    try {
      await axiosClient.post('/auth/logout');
    } finally {
      set({
        admin: null,
        isAuthenticated: false,
        isCheckingAuth: false,
      });
    }
  },
}));

export default useAuthStore;