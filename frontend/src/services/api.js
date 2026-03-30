import axios from 'axios';

// In development, use relative paths with Vite proxy
// In production, use environment variable or /api prefix
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

console.log('API service initialized with baseURL:', API_BASE_URL);

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Add request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('API error:', error.message, error.response?.status, error.response?.statusText);
    return Promise.reject(error);
  }
);

export const todoApi = {
  // Get all todos
  getTodos: () => api.get('/todos'),
  
  // Get single todo
  getTodo: (id) => api.get(`/todos/${id}`),
  
  // Create new todo
  createTodo: (data) => api.post('/todos', data),
  
  // Update todo
  updateTodo: (id, data) => api.put(`/todos/${id}`, data),
  
  // Toggle todo completion status
  toggleTodo: (id) => api.put(`/todos/${id}/toggle`),
  
  // Delete todo
  deleteTodo: (id) => api.delete(`/todos/${id}`),
};

export default api;
