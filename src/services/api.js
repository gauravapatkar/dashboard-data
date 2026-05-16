// services/api.js — Axios instance + all API calls

import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

// ── Request interceptor (log / auth tokens) ──
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// ── Response interceptor (uniform error shape) ──
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// ─── Products ─────────────────────────────────────────────────
export const productService = {
  getAll:    ()           => api.get('/products'),
  getById:   (id)         => api.get(`/products/${id}`),
  create:    (data)       => api.post('/products', data),
  update:    (id, data)   => api.put(`/products/${id}`, data),
  delete:    (id)         => api.delete(`/products/${id}`),
};

// ─── Sales ────────────────────────────────────────────────────
export const salesService = {
  getAll:    ()           => api.get('/sales'),
  getById:   (id)         => api.get(`/sales/${id}`),
};

// ─── Categories ───────────────────────────────────────────────
export const categoryService = {
  getAll:    ()           => api.get('/categories'),
};

// ─── Users ────────────────────────────────────────────────────
export const userService = {
  getAll:    ()           => api.get('/users'),
  getById:   (id)         => api.get(`/users/${id}`),
  create:    (data)       => api.post('/users', data),
  update:    (id, data)   => api.put(`/users/${id}`, data),
  delete:    (id)         => api.delete(`/users/${id}`),
};

export default api;
