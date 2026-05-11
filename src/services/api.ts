import axios from 'axios';
import type { User, Patient, RendezVous, Consultation, AuditLog, Stats, LoginCredentials, ApiResponse } from '@/types';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export const api = {
  auth: {
    login: (credentials: LoginCredentials) =>
      apiClient.post<ApiResponse<{ user: User; token: string }>>('/login', credentials),
    logout: () =>
      apiClient.post('/logout'),
    me: () =>
      apiClient.get<ApiResponse<User>>('/user'),
  },

  patients: {
    getAll: () => apiClient.get<ApiResponse<Patient[]>>('/patients'),
    getOne: (id: number) => apiClient.get<ApiResponse<Patient>>(`/patients/${id}`),
    create: (patient: Partial<Patient>) => apiClient.post<ApiResponse<Patient>>('/patients', patient),
    update: (id: number, patient: Partial<Patient>) => apiClient.put<ApiResponse<Patient>>(`/patients/${id}`, patient),
    delete: (id: number) => apiClient.delete(`/patients/${id}`),
  },

  rendezvous: {
    getAll: () => apiClient.get<ApiResponse<RendezVous[]>>('/rendez-vous'),
    getOne: (id: number) => apiClient.get<ApiResponse<RendezVous>>(`/rendez-vous/${id}`),
    create: (rdv: Partial<RendezVous>) => apiClient.post<ApiResponse<RendezVous>>('/rendez-vous', rdv),
    update: (id: number, rdv: Partial<RendezVous>) => apiClient.put<ApiResponse<RendezVous>>(`/rendez-vous/${id}`, rdv),
    delete: (id: number) => apiClient.delete(`/rendez-vous/${id}`),
  },

  consultations: {
    getAll: () => apiClient.get<ApiResponse<Consultation[]>>('/consultations'),
    getOne: (id: number) => apiClient.get<ApiResponse<Consultation>>(`/consultations/${id}`),
    create: (consultation: Partial<Consultation>) => apiClient.post<ApiResponse<Consultation>>('/consultations', consultation),
    update: (id: number, consultation: Partial<Consultation>) => apiClient.put<ApiResponse<Consultation>>(`/consultations/${id}`, consultation),
    delete: (id: number) => apiClient.delete(`/consultations/${id}`),
  },

  users: {
    getAll: () => apiClient.get<ApiResponse<User[]>>('/users'),
    getOne: (id: number) => apiClient.get<ApiResponse<User>>(`/users/${id}`),
    create: (user: Partial<User>) => apiClient.post<ApiResponse<User>>('/users', user),
    update: (id: number, user: Partial<User>) => apiClient.put<ApiResponse<User>>(`/users/${id}`, user),
    delete: (id: number) => apiClient.delete(`/users/${id}`),
  },

  audit: {
    getAll: () => apiClient.get<ApiResponse<AuditLog[]>>('/audit'),
    filter: (filters: Record<string, string>) => apiClient.get<ApiResponse<AuditLog[]>>('/audit', { params: filters }),
  },

  dashboard: {
    getStats: () => apiClient.get<ApiResponse<Stats>>('/dashboard/stats'),
    getTodayAppointments: () => apiClient.get<ApiResponse<RendezVous[]>>('/dashboard/today-appointments'),
    getRecentActivity: () => apiClient.get<ApiResponse<AuditLog[]>>('/dashboard/recent-activity'),
  },
};

export default api;
