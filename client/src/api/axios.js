import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor - add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      // Token invalid or expired
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.dispatchEvent(new CustomEvent('auth:logout'));
    } else if (status === 403) {
      // Access denied (e.g., user token used for admin route)
      // Clear auth and redirect - token might belong to different user
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.dispatchEvent(new CustomEvent('auth:forbidden'));
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout')
};

// Perfume API
export const perfumeAPI = {
  getAll: (params) => api.get('/perfumes', { params }),
  getById: (id) => api.get(`/perfumes/${id}`),
  create: (data) => api.post('/perfumes', data),
  update: (id, data) => api.put(`/perfumes/${id}`, data),
  delete: (id) => api.delete(`/perfumes/${id}`),
  addComment: (id, data) => api.post(`/perfumes/${id}/comment`, data),
  updateComment: (perfumeId, commentId, data) => api.put(`/perfumes/${perfumeId}/comment/${commentId}`, data),
  deleteComment: (perfumeId, commentId) => api.delete(`/perfumes/${perfumeId}/comment/${commentId}`)
};

// Brand API
export const brandAPI = {
  getAll: () => api.get('/brands'),
  getById: (id) => api.get(`/brands/${id}`),
  create: (data) => api.post('/brands', data),
  update: (id, data) => api.put(`/brands/${id}`, data),
  delete: (id) => api.delete(`/brands/${id}`)
};

// Member API
export const memberAPI = {
  getProfile: () => api.get('/member/profile'),
  updateProfile: (data) => api.put('/member/profile', data),
  changePassword: (data) => api.post('/member/change-password', data)
};

// Admin API
export const adminAPI = {
  getDashboard: () => api.get('/admin'),
  getAllMembers: () => api.get('/admin/members'),
  getAllBrands: () => api.get('/admin/brands'),
  createBrand: (data) => api.post('/admin/brands', data),
  getBrandById: (id) => api.get(`/admin/brands/${id}`),
  updateBrand: (id, data) => api.put(`/admin/brands/${id}`, data),
  deleteBrand: (id) => api.delete(`/admin/brands/${id}`),
  getAllPerfumes: () => api.get('/admin/perfumes'),
  createPerfume: (data) => api.post('/admin/perfumes', data),
  getPerfumeById: (id) => api.get(`/admin/perfumes/${id}`),
  updatePerfume: (id, data) => api.put(`/admin/perfumes/${id}`, data),
  deletePerfume: (id) => api.delete(`/admin/perfumes/${id}`)
};

// Collectors API
export const collectorsAPI = {
  getAll: () => api.get('/collectors')
};

export default api;
