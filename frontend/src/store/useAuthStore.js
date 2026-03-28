import { create } from 'zustand';
import axiosInstance from '../utils/axios';

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,   // only for initial checkAuth
  isSubmitting: false, // for login/register form actions

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get('/auth/me');
      set({ user: res.data.user, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  login: async (email, password) => {
    set({ isSubmitting: true });
    try {
      const res = await axiosInstance.post('/auth/login', { email, password });
      set({ user: res.data.user, isAuthenticated: true, isSubmitting: false });
      return { success: true };
    } catch (error) {
      set({ isSubmitting: false });
      return { success: false, message: error.response?.data?.message || 'Login failed' };
    }
  },

  register: async (userData) => {
    set({ isSubmitting: true });
    try {
      const res = await axiosInstance.post('/auth/register', userData);
      set({ user: res.data.user, isAuthenticated: true, isSubmitting: false });
      return { success: true };
    } catch (error) {
      set({ isSubmitting: false });
      return { success: false, message: error.response?.data?.message || 'Registration failed' };
    }
  },

  logout: async () => {
    try {
      await axiosInstance.post('/auth/logout');
      set({ user: null, isAuthenticated: false });
    } catch (error) {
      console.error('Logout failed', error);
    }
  }
}));

export default useAuthStore;
