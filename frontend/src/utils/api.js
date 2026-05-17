import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.error ||
      error.message ||
      'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

export const candidateAPI = {
  getAll: (params = {}) => api.get('/candidates', { params }),
  create: (data) => api.post('/candidates', data),
  delete: (id) => api.delete(`/candidates/${id}`),
};

export const matchAPI = {
  match: (data) => api.post('/match', data),
};

export const aiAPI = {
  shortlist: (data) => api.post('/ai/shortlist', data),
};

export default api;
