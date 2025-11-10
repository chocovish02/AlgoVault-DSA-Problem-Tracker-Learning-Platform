import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

export const problemAPI = {
  getAll: () => api.get('/problems'),
  getOne: (id) => api.get(`/problems/${id}`),
  create: (data) => api.post('/problems', data),
  update: (id, data) => api.put(`/problems/${id}`, data),
  delete: (id) => api.delete(`/problems/${id}`),
  search: (params) => api.get('/problems/search', { params }),
};

export const statsAPI = {
  get: () => api.get('/stats'),
};

export const exportAPI = {
  csv: () => api.get('/export', { responseType: 'blob' }),
};

export const runAPI = {
  run: (payload) => api.post('/run', payload),
};

export default api;