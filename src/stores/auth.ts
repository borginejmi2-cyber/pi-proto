import { ref } from 'vue';
import { defineStore } from 'pinia';
import type { User, LoginCredentials } from '@/types';
import api from '@/services/api';

export const useAuthStore = defineStore('auth', () => {
  const isLoggedIn = ref<boolean>(!!localStorage.getItem('auth_token'));
  const currentUser = ref<User | null>(null);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const login = async (credentials: LoginCredentials) => {
    loading.value = true;
    error.value = null;

    try {
      const response = await api.auth.login(credentials);

      if (response.data.success) {
        localStorage.setItem('auth_token', response.data.data.token);
        currentUser.value = response.data.data.user;
        isLoggedIn.value = true;
        return true;
      }
    } catch (err: unknown) {
      const axiosError = err as { response?: { data?: { message?: string } } };
      error.value = axiosError.response?.data?.message || 'Erreur de connexion';
      return false;
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    try {
      await api.auth.logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      localStorage.removeItem('auth_token');
      currentUser.value = null;
      isLoggedIn.value = false;
    }
  };

  const fetchCurrentUser = async () => {
    if (!localStorage.getItem('auth_token')) return;

    try {
      const response = await api.auth.me();
      if (response.data.success) {
        currentUser.value = response.data.data;
      }
    } catch (err) {
      console.error('Failed to fetch user:', err);
      logout();
    }
  };

  return {
    isLoggedIn,
    currentUser,
    loading,
    error,
    login,
    logout,
    fetchCurrentUser
  };
});
